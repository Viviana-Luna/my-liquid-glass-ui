'use client'

import type { ReactNode } from 'react'
import { GlassCard } from '../liquid-glass/glass-card'
import { useGlassConfig } from '../provider/GlassProvider'

export type GlassTimelineStatus = 'completed' | 'active' | 'warning' | 'error' | 'pending'

export interface GlassTimelineItem {
  readonly id: string
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly time?: ReactNode
  readonly meta?: ReactNode
  readonly status?: GlassTimelineStatus
}

export interface GlassTimelineProps {
  readonly items: readonly GlassTimelineItem[]
  readonly className?: string
}

const NODE_STYLES: Record<GlassTimelineStatus, string> = {
  completed: 'border-emerald-400/50 bg-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.45)]',
  active:
    'border-sky-400/70 bg-[#0066FF] text-white shadow-[0_0_14px_rgba(0,102,255,0.75)] ring-4 ring-[#0066FF]/20',
  warning: 'border-amber-400/50 bg-amber-500 text-white shadow-[0_0_10px_rgba(245,158,11,0.45)]',
  error: 'border-rose-400/50 bg-rose-500 text-white shadow-[0_0_10px_rgba(244,63,94,0.45)]',
  pending: 'border-current/20 bg-current/10 opacity-50',
}

export function GlassTimeline({ items, className = '' }: GlassTimelineProps) {
  const { isDark } = useGlassConfig()

  return (
    <ol className={`relative flex flex-col gap-4 ${className}`}>
      {items.map((item, idx) => {
        const status = item.status ?? 'completed'
        const isLast = idx === items.length - 1
        return (
          <li key={item.id} className="relative flex gap-3.5">
            {/* 纵向轨道与节点 */}
            <div className="relative flex flex-col items-center">
              <span
                aria-hidden="true"
                className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold ${NODE_STYLES[status]}`}
              >
                {status === 'completed'
                  ? '✓'
                  : status === 'error'
                    ? '!'
                    : status === 'active'
                      ? '•'
                      : ''}
              </span>
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`mt-1.5 w-px flex-1 ${
                    isDark ? 'bg-white/12' : 'bg-black/12'
                  }`}
                />
              )}
            </div>

            {/* 步骤详情玻璃卡片 */}
            <GlassCard
              blur={12}
              tint={isDark ? 0.56 : 0.82}
              className={`mb-1 flex-1 rounded-2xl border px-4 py-3 ${
                status === 'active'
                  ? 'border-[#3291FF]/45'
                  : isDark
                    ? 'border-white/10'
                    : 'border-black/8'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold tracking-tight">{item.title}</div>
                <div className="flex items-center gap-2 font-mono text-[11px] opacity-55">
                  {item.meta && (
                    <span className="rounded-md bg-current/10 px-1.5 py-0.5 text-[10px]">
                      {item.meta}
                    </span>
                  )}
                  {item.time && <span>{item.time}</span>}
                </div>
              </div>
              {item.description && (
                <div className="mt-1.5 text-xs leading-relaxed opacity-75">{item.description}</div>
              )}
            </GlassCard>
          </li>
        )
      })}
    </ol>
  )
}

/* ==================== GlassEmpty ==================== */

export interface GlassEmptyProps {
  readonly icon?: ReactNode
  readonly title?: ReactNode
  readonly description?: ReactNode
  readonly action?: ReactNode
  readonly className?: string
}

export function GlassEmpty({
  icon,
  title = 'Nothing here yet',
  description,
  action,
  className = '',
}: GlassEmptyProps) {
  const { isDark } = useGlassConfig()

  return (
    <GlassCard
      blur={14}
      tint={isDark ? 0.56 : 0.84}
      className={`flex flex-col items-center justify-center rounded-3xl border px-6 py-10 text-center ${
        isDark ? 'border-white/10' : 'border-black/8'
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className={`mb-3.5 flex size-12 items-center justify-center rounded-2xl border backdrop-blur-xl ${
          isDark
            ? 'border-white/16 bg-white/8 text-sky-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)]'
            : 'border-black/10 bg-black/5 text-[#0066FF]'
        }`}
      >
        {icon ?? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-6">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        )}
      </div>
      {title && <div className="text-sm font-semibold tracking-tight">{title}</div>}
      {description && (
        <p className="mt-1 max-w-xs text-xs leading-relaxed opacity-65">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </GlassCard>
  )
}

export default GlassTimeline
