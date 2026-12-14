'use client'

import { useState, type ReactNode } from 'react'
import { GlassCard } from '../liquid-glass/glass-card'
import { useGlassConfig } from '../provider/GlassProvider'

export interface GlassTreeNode {
  readonly id: string
  readonly label: ReactNode
  readonly icon?: ReactNode
  readonly badge?: ReactNode
  readonly disabled?: boolean
  readonly children?: readonly GlassTreeNode[]
}

export interface GlassTreeProps {
  readonly data: readonly GlassTreeNode[]
  readonly value?: string
  readonly defaultValue?: string
  readonly onValueChange?: (id: string, node: GlassTreeNode) => void
  readonly defaultExpanded?: readonly string[]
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
        className={`size-4 shrink-0 ${expanded ? 'text-sky-400' : 'opacity-65'}`}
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
  defaultExpanded = [],
  className = '',
}: GlassTreeProps) {
  const { isDark } = useGlassConfig()
  const [internalVal, setInternalVal] = useState<string | undefined>(defaultValue)
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(defaultExpanded))

  const selectedId = value !== undefined ? value : internalVal

  const toggleExpand = (id: string) => {
    setExpanded(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectNode = (node: GlassTreeNode) => {
    if (node.disabled) return
    if (node.children?.length) toggleExpand(node.id)
    if (value === undefined) setInternalVal(node.id)
    onValueChange?.(node.id, node)
  }

  const renderNodes = (nodes: readonly GlassTreeNode[], depth: number): ReactNode =>
    nodes.map(node => {
      const isBranch = Boolean(node.children && node.children.length > 0)
      const isOpen = expanded.has(node.id)
      const isSelected = selectedId === node.id

      return (
        <div key={node.id} role="treeitem" aria-expanded={isBranch ? isOpen : undefined} aria-selected={isSelected}>
          <button
            type="button"
            disabled={node.disabled}
            onClick={() => selectNode(node)}
            style={{ paddingLeft: `${depth * 16 + 10}px` }}
            className={`group flex w-full cursor-pointer items-center gap-2 rounded-xl pr-3 py-1.5 text-left text-xs font-medium transition-all ${
              isSelected
                ? isDark
                  ? 'bg-[#0066FF]/22 text-sky-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                  : 'bg-[#0066FF]/12 text-[#0055d4]'
                : isDark
                  ? 'text-neutral-300 hover:bg-white/[0.06] hover:text-white'
                  : 'text-neutral-700 hover:bg-black/[0.04] hover:text-neutral-950'
            } ${node.disabled ? 'cursor-not-allowed opacity-40' : ''}`}
          >
            <span className="flex size-3.5 shrink-0 items-center justify-center">
              {isBranch && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  className={`size-3 opacity-60 transition-transform duration-200 ${
                    isOpen ? 'rotate-90' : ''
                  }`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
                </svg>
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

          {isBranch && isOpen && node.children && (
            <div role="group" className="mt-0.5">
              {renderNodes(node.children, depth + 1)}
            </div>
          )}
        </div>
      )
    })

  return (
    <GlassCard
      role="tree"
      blur={14}
      tint={isDark ? 0.6 : 0.82}
      className={`rounded-2xl border p-2 ${
        isDark ? 'border-white/10' : 'border-black/8'
      } ${className}`}
    >
      <div className="flex flex-col gap-0.5">{renderNodes(data, 0)}</div>
    </GlassCard>
  )
}

export default GlassTree
