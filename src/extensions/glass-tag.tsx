'use client'

import { useState, type ReactNode } from 'react'
import { GlassLayer, GlassSwap } from '../liquid-glass/glass-layer'
import { useGlassConfig } from '../provider/GlassProvider'

export type GlassTagColor = 'neutral' | 'blue' | 'emerald' | 'amber' | 'rose' | 'purple'

/** 标签表面材质：默认 `'flat'` 为克制扁平徽标，避免浮窗内泛滥；需要浮在壁纸或立绘上方时传 `'glass'`。 */
export type GlassTagSurface = 'flat' | 'glass'

export interface GlassTagProps {
  readonly surface?: GlassTagSurface
  readonly color?: GlassTagColor
  readonly dot?: boolean
  readonly selectable?: boolean
  readonly selected?: boolean
  readonly defaultSelected?: boolean
  readonly onSelectedChange?: (selected: boolean) => void
  readonly closable?: boolean
  readonly onClose?: () => void
  readonly size?: 'sm' | 'md'
  readonly icon?: ReactNode
  readonly className?: string
  readonly children: ReactNode
}

const COLOR_STYLES: Record<
  GlassTagColor,
  { readonly pill: string; readonly activePill: string; readonly dot: string }
> = {
  neutral: {
    pill: 'border-current/15 bg-current/[0.06] text-inherit',
    activePill: 'border-white/30 bg-neutral-800 text-white dark:bg-white dark:text-neutral-950',
    dot: 'bg-neutral-400',
  },
  blue: {
    pill: 'border-sky-500/30 bg-sky-500/12 text-sky-600 dark:text-sky-300',
    activePill: 'border-sky-400/50 bg-[#0066FF] text-white',
    dot: 'bg-sky-400',
  },
  emerald: {
    pill: 'border-emerald-500/30 bg-emerald-500/12 text-emerald-600 dark:text-emerald-300',
    activePill: 'border-emerald-400/50 bg-emerald-600 text-white',
    dot: 'bg-emerald-400',
  },
  amber: {
    pill: 'border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-300',
    activePill: 'border-amber-400/50 bg-amber-500 text-white',
    dot: 'bg-amber-400',
  },
  rose: {
    pill: 'border-rose-500/30 bg-rose-500/12 text-rose-600 dark:text-rose-300',
    activePill: 'border-rose-400/50 bg-rose-600 text-white',
    dot: 'bg-rose-400',
  },
  purple: {
    pill: 'border-purple-500/30 bg-purple-500/12 text-purple-600 dark:text-purple-300',
    activePill: 'border-purple-400/50 bg-purple-600 text-white',
    dot: 'bg-purple-400',
  },
}

export function GlassTag({
  surface = 'flat',
  color = 'neutral',
  dot = false,
  selectable = false,
  selected,
  defaultSelected = false,
  onSelectedChange,
  closable = false,
  onClose,
  size = 'md',
  icon,
  className = '',
  children,
}: GlassTagProps) {
  const { isDark } = useGlassConfig()
  const [internalSel, setInternalSel] = useState(defaultSelected)
  const [removed, setRemoved] = useState(false)
  if (removed) return null

  const isGlass = surface === 'glass'
  const isSelected = selectable && (selected !== undefined ? selected : internalSel)
  const cfg = COLOR_STYLES[color]
  const sizeCls = size === 'sm' ? 'h-6 px-2.5 text-[11px] gap-1.5' : 'h-7 px-3 text-xs gap-1.5'

  const toggle = () => {
    if (!selectable) return
    const next = !isSelected
    if (selected === undefined) setInternalSel(next)
    onSelectedChange?.(next)
  }

  return (
    <span
      {...(isGlass ? { 'data-glass-host': '' } : {})}
      role={selectable ? 'button' : undefined}
      tabIndex={selectable ? 0 : undefined}
      aria-pressed={selectable ? isSelected : undefined}
      onClick={selectable ? toggle : undefined}
      onKeyDown={
        selectable
          ? e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                toggle()
              }
            }
          : undefined
      }
      className={`relative inline-flex items-center rounded-full border font-medium whitespace-nowrap transition-colors select-none ${sizeCls} ${
        isSelected ? cfg.activePill : cfg.pill
      } ${selectable ? 'cursor-pointer' : ''} ${className}`}
    >
      {isGlass && (
        <GlassLayer
          material={isSelected ? 'tinted' : 'clear'}
          tint={isDark ? 0.45 : 0.65}
          blur={8}
          swell={selectable}
          pull={false}
        />
      )}
      {dot && (
        <span
          aria-hidden="true"
          className={`size-1.5 shrink-0 rounded-full ${isSelected ? 'bg-white' : cfg.dot}`}
        />
      )}
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      {isGlass ? <GlassSwap>{children}</GlassSwap> : <span>{children}</span>}
      {closable && (
        <button
          type="button"
          aria-label="Remove tag"
          onClick={e => {
            e.stopPropagation()
            setRemoved(true)
            onClose?.()
          }}
          className="-mr-1 ml-0.5 flex size-4 cursor-pointer items-center justify-center rounded-full opacity-65 transition-opacity hover:bg-current/15 hover:opacity-100"
        >
          ×
        </button>
      )}
    </span>
  )
}

export default GlassTag
