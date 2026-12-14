'use client'

import { useState, type ReactNode } from 'react'
import { GlassCard } from '../liquid-glass/glass-card'
import { useGlassConfig } from '../provider/GlassProvider'

export type GlassAlertVariant = 'info' | 'success' | 'warning' | 'error' | 'neutral'

export interface GlassAlertProps {
  readonly variant?: GlassAlertVariant
  readonly title?: ReactNode
  readonly children?: ReactNode
  readonly icon?: ReactNode
  readonly action?: ReactNode
  readonly closable?: boolean
  readonly onClose?: () => void
  readonly className?: string
}

const VARIANT_STYLES: Record<
  GlassAlertVariant,
  { readonly ring: string; readonly dot: string; readonly iconPath: string }
> = {
  info: {
    ring: 'border-sky-500/30 bg-sky-500/[0.08]',
    dot: 'text-sky-400 bg-sky-500/20',
    iconPath: 'M12 16v-4m0-4h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  },
  success: {
    ring: 'border-emerald-500/30 bg-emerald-500/[0.08]',
    dot: 'text-emerald-400 bg-emerald-500/20',
    iconPath: 'm9 12 2 2 4-4m7 2a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  },
  warning: {
    ring: 'border-amber-500/30 bg-amber-500/[0.08]',
    dot: 'text-amber-400 bg-amber-500/20',
    iconPath:
      'M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z',
  },
  error: {
    ring: 'border-rose-500/30 bg-rose-500/[0.08]',
    dot: 'text-rose-400 bg-rose-500/20',
    iconPath: 'm15 9-6 6m0-6 6 6m7-3a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  },
  neutral: {
    ring: 'border-white/12 bg-white/[0.04]',
    dot: 'text-neutral-300 bg-white/10',
    iconPath: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  },
}

export function GlassAlert({
  variant = 'info',
  title,
  children,
  icon,
  action,
  closable = false,
  onClose,
  className = '',
}: GlassAlertProps) {
  const { isDark } = useGlassConfig()
  const [closed, setClosed] = useState(false)
  if (closed) return null

  const cfg = VARIANT_STYLES[variant]

  return (
    <GlassCard
      role="status"
      blur={14}
      tint={isDark ? 0.56 : 0.78}
      className={`rounded-2xl border p-4 ${cfg.ring} ${className}`}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-xl ${cfg.dot}`}
        >
          {icon ?? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
            >
              <path d={cfg.iconPath} />
            </svg>
          )}
        </span>

        <div className="min-w-0 flex-1">
          {title && <div className="text-sm font-semibold tracking-tight">{title}</div>}
          {children && (
            <div className={`${title ? 'mt-1' : ''} text-xs leading-relaxed opacity-80`}>
              {children}
            </div>
          )}
          {action && <div className="mt-3 flex items-center gap-2">{action}</div>}
        </div>

        {closable && (
          <button
            type="button"
            aria-label="Dismiss alert"
            onClick={() => {
              setClosed(true)
              onClose?.()
            }}
            className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-lg opacity-60 transition-opacity hover:bg-current/10 hover:opacity-100"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-3.5">
              <path strokeLinecap="round" d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </GlassCard>
  )
}

export default GlassAlert
