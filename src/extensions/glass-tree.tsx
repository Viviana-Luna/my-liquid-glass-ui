'use client'

import { useState, type MouseEvent, type ReactNode } from 'react'
import { GlassCard } from '../liquid-glass/glass-card'
import { useGlassConfig } from '../provider/GlassProvider'

export interface GlassTreeNode {
  readonly id: string
  readonly label: ReactNode
  readonly icon?: ReactNode
  readonly badge?: ReactNode
  readonly disabled?: boolean
  /** 显式标明是否为叶子节点；配合 `loadData` 实现异步懒加载分支展开。 */
  readonly isLeaf?: boolean
  readonly children?: readonly GlassTreeNode[]
}

export interface GlassTreeProps {
  readonly data: readonly GlassTreeNode[]
  readonly value?: string
  readonly defaultValue?: string
  readonly onValueChange?: (id: string, node: GlassTreeNode) => void
  readonly expandedIds?: readonly string[]
  readonly defaultExpanded?: readonly string[]
  readonly onExpandedChange?: (ids: string[]) => void
  /** 正在异步加载子节点的节点 ID 集合。 */
  readonly loadingIds?: readonly string[]
  /** 展开尚未加载子项的非叶节点时触发。 */
  readonly loadData?: (node: GlassTreeNode) => void | Promise<void>
  /** 右键点击树节点回调。 */
  readonly onNodeContextMenu?: (event: MouseEvent<HTMLButtonElement>, node: GlassTreeNode) => void
  /** 嵌入式模式：省去外层 GlassCard 边框与背景，直接融入宿主侧栏浮岛。 */
  readonly borderless?: boolean
  readonly className?: string
}

function DefaultTreeIcon({
  isBranch,
  expanded,
}: {
  readonly isBranch: boolean
  readonly expanded: boolean
}) {
  if (isBranch) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className={`size-4 shrink-0 ${expanded ? 'opacity-90' : 'opacity-60'}`}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
        />
      </svg>
    )
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className="size-4 shrink-0 opacity-55"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 2v6h6" />
    </svg>
  )
}

export function GlassTree({
  data,
  value,
  defaultValue,
  onValueChange,
  expandedIds,
  defaultExpanded = [],
  onExpandedChange,
  loadingIds = [],
  loadData,
  onNodeContextMenu,
  borderless = false,
  className = '',
}: GlassTreeProps) {
  const { isDark } = useGlassConfig()
  const [internalVal, setInternalVal] = useState<string | undefined>(defaultValue)
  const [internalExpanded, setInternalExpanded] = useState<Set<string>>(() => new Set(defaultExpanded))

  const selectedId = value !== undefined ? value : internalVal
  const expandedSet = expandedIds !== undefined ? new Set(expandedIds) : internalExpanded
  const loadingSet = new Set(loadingIds)

  const toggleExpand = (node: GlassTreeNode) => {
    const next = new Set(expandedSet)
    const willOpen = !next.has(node.id)
    if (willOpen) next.add(node.id)
    else next.delete(node.id)
    if (expandedIds === undefined) setInternalExpanded(next)
    onExpandedChange?.([...next])
    if (willOpen && loadData && (!node.children || node.children.length === 0) && !node.isLeaf) {
      void loadData(node)
    }
  }

  const selectNode = (node: GlassTreeNode, isBranch: boolean) => {
    if (node.disabled) return
    if (isBranch) toggleExpand(node)
    if (value === undefined) setInternalVal(node.id)
    onValueChange?.(node.id, node)
  }

  const renderNodes = (nodes: readonly GlassTreeNode[], depth: number): ReactNode =>
    nodes.map(node => {
      const hasChildren = Boolean(node.children && node.children.length > 0)
      const isBranch = node.isLeaf === true ? false : hasChildren || (loadData !== undefined && node.isLeaf === false)
      const isOpen = expandedSet.has(node.id)
      const isSelected = selectedId === node.id
      const isLoading = loadingSet.has(node.id)

      return (
        <div
          key={node.id}
          role="treeitem"
          data-tree-node-id={node.id}
          data-selected={isSelected ? 'true' : undefined}
          aria-expanded={isBranch ? isOpen : undefined}
          aria-selected={isSelected}
        >
          <button
            type="button"
            disabled={node.disabled}
            onClick={() => selectNode(node, isBranch)}
            onContextMenu={event => {
              onNodeContextMenu?.(event, node)
            }}
            style={{ paddingLeft: `${depth * 16 + 10}px` }}
            className={`group flex w-full cursor-pointer items-center gap-2 rounded-xl pr-3 py-1.5 text-left text-xs font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] ${
              isSelected
                ? isDark
                  ? 'bg-white/[0.11] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                  : 'bg-black/[0.075] text-neutral-950'
                : isDark
                  ? 'text-neutral-300 hover:bg-white/[0.055] hover:text-white'
                  : 'text-neutral-700 hover:bg-black/[0.04] hover:text-neutral-950'
            } ${node.disabled ? 'cursor-not-allowed opacity-40' : ''}`}
          >
            <span className="flex size-3.5 shrink-0 items-center justify-center">
              {isLoading ? (
                <svg viewBox="0 0 16 16" fill="none" className="size-3 opacity-70" aria-hidden>
                  <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.8" />
                  <path
                    d="M8 2.5A5.5 5.5 0 0 1 13.5 8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    data-glass-spin=""
                    style={{ transformOrigin: '8px 8px' }}
                  />
                </svg>
              ) : (
                isBranch && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    className={`size-3 opacity-55 transition-transform duration-150 ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
                  </svg>
                )
              )}
            </span>

            {node.icon ?? <DefaultTreeIcon isBranch={isBranch} expanded={isOpen} />}

            <span className="min-w-0 flex-1 truncate">{node.label}</span>

            {node.badge && (
              <span className="rounded-md bg-current/10 px-1.5 py-0.5 font-mono text-[10px] opacity-75">
                {node.badge}
              </span>
            )}
          </button>

          {isBranch && isOpen && node.children && node.children.length > 0 && (
            <div role="group" className="mt-0.5">
              {renderNodes(node.children, depth + 1)}
            </div>
          )}
        </div>
      )
    })

  const treeContent = <div className="flex flex-col gap-0.5">{renderNodes(data, 0)}</div>

  if (borderless) {
    return (
      <div role="tree" className={className}>
        {treeContent}
      </div>
    )
  }

  return (
    <GlassCard
      role="tree"
      blur={14}
      tint={isDark ? 0.6 : 0.82}
      className={`rounded-2xl border p-2 ${
        isDark ? 'border-white/10' : 'border-black/8'
      } ${className}`}
    >
      {treeContent}
    </GlassCard>
  )
}

export default GlassTree
