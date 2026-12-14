'use client'

import type { ReactNode } from 'react'
import { useGlassConfig } from '../provider/GlassProvider'
import { GlassNumberRoll } from './glass-number-roll'

export type GlassProgressColor = 'blue' | 'emerald' | 'amber' | 'rose' | 'purple'

export interface GlassProgressProps {
  /** 当前进度值（0 ~ max）。 */
  readonly value?: number
  readonly max?: number
  /** 形态：'bar' 线型进度条 | 'ring' 环形仪表。 */
  readonly variant?: 'bar' | 'ring'
  readonly color?: GlassProgressColor
  /** 不确定进度波浪扫描态。 */
  readonly indeterminate?: boolean
  readonly label?: ReactNode
  readonly showValue?: boolean
  readonly size?: 'sm' | 'md' | 'lg'
  readonly className?: string
}

const BAR_FILLS: Record<GlassProgressColor, { readonly bar: string; readonly stroke: string }> = {
  blue: {
    bar: 'from-[#0066FF] to-sky-400 shadow-[0_0_14px_rgba(0,102,255,0.55)]',
    stroke: '#3291FF',
  },
  emerald: {
    bar: 'from-emerald-600 to-teal-400 shadow-[0_0_14px_rgba(16,185,129,0.55)]',
    stroke: '#10b981',
  },
  amber: {
    bar: 'from-amber-500 to-yellow-400 shadow-[0_0_14px_rgba(245,158,11,0.55)]',
    stroke: '#f59e0b',
  },
  rose: {
    bar: 'from-rose-600 to-pink-400 shadow-[0_0_14px_rgba(244,63,94,0.55)]',
    stroke: '#f43f5e',
  },
  purple: {
    bar: 'from-purple-600 to-fuchsia-400 shadow-[0_0_14px_rgba(147,51,234,0.55)]',
    stroke: '#a855f7',
  },
}

export function GlassProgress({
  value = 0,
  max = 100,
  variant = 'bar',
  color = 'blue',
  indeterminate = false,
  label,
  showValue = true,
  size = 'md',
  className = '',
}: GlassProgressProps) {
  const { isDark } = useGlassConfig()
  const pct = Math.round(Math.min(100, Math.max(0, (value / Math.max(max, 1)) * 100)))
  const palette = BAR_FILLS[color]

  if (variant === 'ring') {
    const dim = size === 'sm' ? 56 : size === 'lg' ? 96 : 76
    const strokeW = size === 'sm' ? 6 : size === 'lg' ? 8 : 7
    const r = (dim - strokeW * 2) / 2
    const circ = 2 * Math.PI * r
    const offset = circ * (1 - pct / 100)

    return (
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : value}
        className={`inline-flex flex-col items-center gap-1.5 ${className}`}
      >
        <div className="relative inline-flex items-center justify-center" style={{ width: dim, height: dim }}>
          <svg width={dim} height={dim} className="-rotate-90">
            <circle
              cx={dim / 2}
              cy={dim / 2}
              r={r}
              fill="none"
              stroke={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}
              strokeWidth={strokeW}
            />
            <circle
              cx={dim / 2}
              cy={dim / 2}
              r={r}
              fill="none"
              stroke={palette.stroke}
              strokeWidth={strokeW}
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              className="transition-[stroke-dashoffset] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </svg>
          {showValue && (
            <span className="absolute font-mono text-xs font-semibold">
              <GlassNumberRoll value={pct} suffix="%" />
            </span>
          )}
        </div>
        {label && <span className="text-xs opacity-70">{label}</span>}
      </div>
    )
  }

  const hCls = size === 'sm' ? 'h-2' : size === 'lg' ? 'h-4' : 'h-2.5'

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={indeterminate ? undefined : value}
      className={`flex w-full flex-col gap-1.5 ${className}`}
    >
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-medium opacity-80">{label}</span>}
          {showValue && !indeterminate && (
            <span className="ml-auto font-mono opacity-65">
              <GlassNumberRoll value={pct} suffix="%" />
            </span>
          )}
        </div>
      )}

      <div
        className={`relative w-full overflow-hidden rounded-full border backdrop-blur-md ${hCls} ${
          isDark
            ? 'border-white/12 bg-white/[0.07] shadow-[inset_0_1px_2px_rgba(0,0,0,0.45)]'
            : 'border-black/8 bg-black/[0.06] shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)]'
        }`}
      >
        {indeterminate ? (
          <div
            className={`mlg-shimmer-bar h-full w-1/2 rounded-full bg-gradient-to-r ${palette.bar}`}
          />
        ) : (
          <div
            style={{ width: `${pct}%` }}
            className={`relative h-full rounded-full bg-gradient-to-r transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${palette.bar}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1 top-0 h-[40%] rounded-full bg-white/35"
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default GlassProgress
