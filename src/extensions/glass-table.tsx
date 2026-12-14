'use client'

import { useMemo, useState, type ReactNode } from 'react'
import { Checkbox } from '../liquid-glass/controls/Checkbox'
import { GlassCard } from '../liquid-glass/glass-card'
import { useGlassConfig } from '../provider/GlassProvider'

export interface GlassTableColumn<T> {
  readonly key: string
  readonly title: ReactNode
  readonly width?: string
  readonly align?: 'left' | 'center' | 'right'
  readonly sortable?: boolean
  readonly sortValue?: (row: T) => string | number
  readonly render?: (row: T, index: number) => ReactNode
}

export interface GlassTableProps<T extends object> {
  readonly columns: readonly GlassTableColumn<T>[]
  readonly data: readonly T[]
  readonly rowKey: (row: T, index: number) => string
  readonly selectable?: boolean
  readonly selectedKeys?: readonly string[]
  readonly onSelectedKeysChange?: (keys: string[]) => void
  readonly compact?: boolean
  readonly emptyText?: ReactNode
  readonly onRowClick?: (row: T) => void
  readonly className?: string
}

export function GlassTable<T extends object>({
  columns,
  data,
  rowKey,
  selectable = false,
  selectedKeys,
  onSelectedKeysChange,
  compact = false,
  emptyText = 'No records match current view',
  onRowClick,
  className = '',
}: GlassTableProps<T>) {
  const { isDark } = useGlassConfig()
  const [sortState, setSortState] = useState<{ key: string; dir: 'asc' | 'desc' } | null>(null)
  const [internalKeys, setInternalKeys] = useState<string[]>([])

  const activeKeys = selectedKeys !== undefined ? selectedKeys : internalKeys
  const selectedSet = useMemo(() => new Set(activeKeys), [activeKeys])

  const updateKeys = (next: string[]) => {
    if (selectedKeys === undefined) setInternalKeys(next)
    onSelectedKeysChange?.(next)
  }

  const sortedData = useMemo(() => {
    if (!sortState) return data
    const col = columns.find(c => c.key === sortState.key)
    if (!col) return data
    const copy = [...data]
    copy.sort((a, b) => {
      const av = col.sortValue ? col.sortValue(a) : String((a as Record<string, unknown>)[col.key] ?? '')
      const bv = col.sortValue ? col.sortValue(b) : String((b as Record<string, unknown>)[col.key] ?? '')
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortState.dir === 'asc' ? av - bv : bv - av
      }
      return sortState.dir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av))
    })
    return copy
  }, [columns, data, sortState])

  const allIds = useMemo(() => sortedData.map((r, i) => rowKey(r, i)), [rowKey, sortedData])
  const allChecked = allIds.length > 0 && allIds.every(id => selectedSet.has(id))

  const toggleSort = (key: string) => {
    setSortState(prev => {
      if (!prev || prev.key !== key) return { key, dir: 'asc' }
      if (prev.dir === 'asc') return { key, dir: 'desc' }
      return null
    })
  }

  const cellPad = compact ? 'px-3.5 py-2 text-xs' : 'px-4 py-3 text-sm'

  return (
    <GlassCard
      blur={14}
      tint={isDark ? 0.62 : 0.85}
      className={`overflow-hidden rounded-2xl border ${
        isDark ? 'border-white/10' : 'border-black/8'
      } ${className}`}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr
              className={`border-b text-xs font-semibold tracking-wide uppercase ${
                isDark
                  ? 'border-white/10 bg-white/[0.03] text-neutral-400'
                  : 'border-black/8 bg-black/[0.02] text-neutral-500'
              }`}
            >
              {selectable && (
                <th className="w-11 px-3.5 py-2.5">
                  <Checkbox
                    size="sm"
                    checked={allChecked}
                    onChange={checked => updateKeys(checked ? [...allIds] : [])}
                    theme={isDark ? 'dark' : 'light'}
                  />
                </th>
              )}
              {columns.map(col => {
                const isSorted = sortState?.key === col.key
                const alignCls =
                  col.align === 'right'
                    ? 'text-right'
                    : col.align === 'center'
                      ? 'text-center'
                      : 'text-left'
                return (
                  <th
                    key={col.key}
                    style={col.width ? { width: col.width } : undefined}
                    className={`px-4 py-2.5 ${alignCls}`}
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(col.key)}
                        className="inline-flex cursor-pointer items-center gap-1 transition-opacity hover:opacity-100"
                      >
                        <span>{col.title}</span>
                        <span className="font-mono text-[10px] opacity-75">
                          {isSorted ? (sortState.dir === 'asc' ? '↑' : '↓') : '↕'}
                        </span>
                      </button>
                    ) : (
                      col.title
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>

          <tbody>
            {sortedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="px-4 py-10 text-center text-xs opacity-55"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              sortedData.map((row, idx) => {
                const id = rowKey(row, idx)
                const checked = selectedSet.has(id)
                return (
                  <tr
                    key={id}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={`border-b last:border-b-0 transition-colors ${
                      isDark ? 'border-white/[0.06]' : 'border-black/[0.05]'
                    } ${
                      checked
                        ? isDark
                          ? 'bg-[#0066FF]/15'
                          : 'bg-[#0066FF]/8'
                        : isDark
                          ? 'hover:bg-white/[0.04]'
                          : 'hover:bg-black/[0.025]'
                    } ${onRowClick ? 'cursor-pointer' : ''}`}
                  >
                    {selectable && (
                      <td
                        className="w-11 px-3.5 py-2"
                        onClick={e => e.stopPropagation()}
                      >
                        <Checkbox
                          size="sm"
                          checked={checked}
                          onChange={next => {
                            if (next) updateKeys([...activeKeys, id])
                            else updateKeys(activeKeys.filter(k => k !== id))
                          }}
                          theme={isDark ? 'dark' : 'light'}
                        />
                      </td>
                    )}
                    {columns.map(col => {
                      const alignCls =
                        col.align === 'right'
                          ? 'text-right'
                          : col.align === 'center'
                            ? 'text-center'
                            : 'text-left'
                      return (
                        <td key={col.key} className={`${cellPad} ${alignCls}`}>
                          {col.render ? col.render(row, idx) : ((row as Record<string, unknown>)[col.key] as ReactNode)}
                        </td>
                      )
                    })}
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </GlassCard>
  )
}

export default GlassTable
