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

/**
 * 克制对齐 Apple HIG 系统语义色：表面维持中性磨砂玻璃质感，
 * 仅在图标徽标与微弱边界处传达状态语义，避免过饱和色块污染桌面界面。
 */
const VARIANT_STYLES: Record<
  GlassAlertVariant,
  { readonly ring: string; readonly dot: string; readonly iconPath: string }
> = {
  info: {
    ring: 'border-black/[0.09] dark:border-white/[0.13]',
    dot: 'text-[#0088ff] bg-[#0088ff]/[0.11] dark:text-[#409cff] dark:bg-[#409cff]/[0.14]',
    iconPath: 'M12 16v-4m0-4h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  },
  success: {
    ring: 'border-[#28cd41]/25 dark:border-[#30d158]/28',
    dot: 'text-[#1c8a31] bg-[#28cd41]/[0.12] dark:text-[#4ade80] dark:bg-[#30d158]/[0.14]',
    iconPath: 'm9 12 2 2 4-4m7 2a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  },
  warning: {
    ring: 'border-[#ff9500]/28 dark:border-[#ff9f0a]/30',
    dot: 'text-[#b86200] bg-[#ff9500]/[0.12] dark:text-[#ffb340] dark:bg-[#ff9f0a]/[0.15]',
    iconPath:
      'M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z',
  },
  error: {
    ring: 'border-[#ff383c]/30 dark:border-[#ff453a]/32',
    dot: 'text-[#d9262a] bg-[#ff383c]/[0.11] dark:text-[#ff6961] dark:bg-[#ff453a]/[0.15]',
    iconPath: 'm15 9-6 6m0-6 6 6m7-3a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  },
  neutral: {
    ring: 'border-black/[0.08] dark:border-white/[0.12]',
    dot: 'text-neutral-600 bg-black/[0.06] dark:text-neutral-300 dark:bg-white/[0.08]',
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
      role={variant === 'error' ? 'alert' : 'status'}
      blur={12}
      tint={isDark ? 0.62 : 0.82}
      className={`rounded-2xl border p-3.5 ${cfg.ring} ${className}`}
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
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
            >
              <path d={cfg.iconPath} />
            </svg>
          )}
        </span>

        <div className="min-w-0 flex-1">
          {title && <div className="text-[13px] font-semibold tracking-tight">{title}</div>}
          {children && (
            <div className={`${title ? 'mt-1' : ''} text-xs leading-relaxed opacity-78`}>
              {children}
            </div>
          )}
          {action && <div className="mt-2.5 flex items-center gap-2">{action}</div>}
        </div>

        {closable && (
          <button
            type="button"
            aria-label="关闭提示"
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
