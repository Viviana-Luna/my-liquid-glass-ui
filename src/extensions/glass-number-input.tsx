'use client'

import { useId, useState, type KeyboardEvent, type ReactNode } from 'react'
import { GlassLayer } from '../liquid-glass/glass-layer'
import { useGlassConfig } from '../provider/GlassProvider'

export interface GlassNumberInputProps {
  readonly value?: number
  readonly defaultValue?: number
  readonly onValueChange?: (value: number) => void
  readonly min?: number
  readonly max?: number
  readonly step?: number
  readonly precision?: number
  readonly label?: ReactNode
  readonly suffix?: ReactNode
  readonly size?: 'sm' | 'md' | 'lg'
  readonly disabled?: boolean
  readonly className?: string
}

export function GlassNumberInput({
  value,
  defaultValue = 0,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  precision,
  label,
  suffix,
  size = 'md',
  disabled = false,
  className = '',
}: GlassNumberInputProps) {
  const id = useId()
  const { isDark } = useGlassConfig()
  const [internal, setInternal] = useState(defaultValue)
  const [draft, setDraft] = useState<string | null>(null)

  const decimals =
    precision ??
    (() => {
      const s = String(step)
      const dot = s.indexOf('.')
      return dot === -1 ? 0 : s.length - dot - 1
    })()

  const current = value !== undefined ? value : internal

  const commit = (raw: number) => {
    const clamped = Math.min(max, Math.max(min, Number(raw.toFixed(decimals))))
    if (Number.isNaN(clamped)) return
    if (value === undefined) setInternal(clamped)
    onValueChange?.(clamped)
  }

  const bump = (dir: 1 | -1, mult = 1) => {
    if (disabled) return
    commit(current + dir * step * mult)
    setDraft(null)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      bump(1, e.shiftKey ? 10 : 1)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      bump(-1, e.shiftKey ? 10 : 1)
    }
  }

  const heightCls = size === 'sm' ? 'h-8 text-xs' : size === 'lg' ? 'h-12 text-base' : 'h-10 text-sm'
  const btnSizeCls = size === 'sm' ? 'w-7' : size === 'lg' ? 'w-10' : 'w-8'

  return (
    <div className={`inline-flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium opacity-80">
          {label}
        </label>
      )}

      <div
        data-glass-host=""
        className={`relative inline-flex items-center rounded-full border ${heightCls} ${
          isDark
            ? 'border-white/14 bg-white/[0.06] text-white'
            : 'border-black/10 bg-black/[0.04] text-neutral-900'
        } ${disabled ? 'opacity-45' : ''}`}
      >
        <GlassLayer material="clear" tint={isDark ? 0.55 : 0.72} blur={10} swell={false} />

        <button
          type="button"
          aria-label="Decrease value"
          disabled={disabled || current <= min}
          onClick={e => bump(-1, e.shiftKey ? 10 : 1)}
          className={`flex h-full ${btnSizeCls} shrink-0 cursor-pointer items-center justify-center rounded-l-full opacity-75 transition-opacity hover:bg-current/10 hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-30`}
        >
          −
        </button>

        <div className="flex items-center px-1.5">
          <input
            id={id}
            type="text"
            inputMode="decimal"
            disabled={disabled}
            value={draft ?? current.toFixed(decimals)}
            onKeyDown={onKeyDown}
            onChange={e => setDraft(e.target.value)}
            onBlur={() => {
              if (draft !== null) {
                const parsed = Number(draft)
                if (!Number.isNaN(parsed)) commit(parsed)
                setDraft(null)
              }
            }}
            className="w-16 bg-transparent text-center font-mono tabular-nums outline-none"
          />
          {suffix && <span className="pr-1 text-xs opacity-50 select-none">{suffix}</span>}
        </div>

        <button
          type="button"
          aria-label="Increase value"
          disabled={disabled || current >= max}
          onClick={e => bump(1, e.shiftKey ? 10 : 1)}
          className={`flex h-full ${btnSizeCls} shrink-0 cursor-pointer items-center justify-center rounded-r-full opacity-75 transition-opacity hover:bg-current/10 hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-30`}
        >
          +
        </button>
      </div>
    </div>
  )
}

export default GlassNumberInput
