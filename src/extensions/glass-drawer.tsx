'use client'

import { useEffect, useId, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useGlassConfig } from '../provider/GlassProvider'

export type GlassDrawerSide = 'right' | 'left' | 'bottom'

export interface GlassDrawerProps {
  readonly open: boolean
  readonly onOpenChange: (open: boolean) => void
  readonly side?: GlassDrawerSide
  readonly title?: ReactNode
  readonly description?: ReactNode
  readonly footer?: ReactNode
  readonly className?: string
  readonly children: ReactNode
}

export function GlassDrawer({
  open,
  onOpenChange,
  side = 'right',
  title,
  description,
  footer,
  className = '',
  children,
}: GlassDrawerProps) {
  const titleId = useId()
  const { isDark } = useGlassConfig()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onOpenChange])

  if (!open || typeof document === 'undefined') return null

  const layoutMap: Record<GlassDrawerSide, string> = {
    right:
      'inset-y-3 right-3 w-[min(26rem,calc(100vw-1.5rem))] rounded-3xl animate-[mlg-drawer-right_0.34s_cubic-bezier(0.22,1,0.36,1)_both]',
    left:
      'inset-y-3 left-3 w-[min(26rem,calc(100vw-1.5rem))] rounded-3xl animate-[mlg-drawer-left_0.34s_cubic-bezier(0.22,1,0.36,1)_both]',
    bottom:
      'inset-x-3 bottom-3 mx-auto max-h-[82vh] max-w-2xl rounded-3xl animate-[glass-in_0.32s_cubic-bezier(0.22,1,0.36,1)_both]',
  }

  return createPortal(
    <div className="fixed inset-0 z-[110] flex">
      <style href="mlg-drawer-keyframes" precedence="default">{`
        @keyframes mlg-drawer-right { from { opacity: 0; transform: translate3d(28px, 0, 0) scale(0.98); } to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); } }
        @keyframes mlg-drawer-left { from { opacity: 0; transform: translate3d(-28px, 0, 0) scale(0.98); } to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); } }
      `}</style>

      {/* 遮罩背景 */}
      <div
        aria-hidden="true"
        onClick={() => onOpenChange(false)}
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
      />

      {/* 磨砂玻璃抽屉主体 */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={`fixed z-10 flex flex-col overflow-hidden border shadow-2xl backdrop-blur-2xl ${
          layoutMap[side]
        } ${
          isDark
            ? 'border-white/16 bg-neutral-950/82 text-white shadow-black/70'
            : 'border-black/10 bg-white/88 text-neutral-900 shadow-black/20'
        } ${className}`}
      >
        {side === 'bottom' && (
          <div className="flex justify-center pt-3">
            <span className="h-1.5 w-10 rounded-full bg-current/20" />
          </div>
        )}

        <div
          className={`flex items-start justify-between gap-4 border-b px-6 py-4 ${
            isDark ? 'border-white/10' : 'border-black/8'
          }`}
        >
          <div>
            {title && (
              <h2 id={titleId} className="text-base font-semibold tracking-tight">
                {title}
              </h2>
            )}
            {description && <p className="mt-1 text-xs opacity-65">{description}</p>}
          </div>

          <button
            type="button"
            aria-label="Close drawer"
            onClick={() => onOpenChange(false)}
            className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-current/8 text-sm opacity-75 transition-opacity hover:bg-current/15 hover:opacity-100"
          >
            ✕
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5 text-sm">{children}</div>

        {footer && (
          <div
            className={`flex items-center justify-end gap-2.5 border-t px-6 py-4 ${
              isDark ? 'border-white/10 bg-white/[0.02]' : 'border-black/8 bg-black/[0.02]'
            }`}
          >
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}

export default GlassDrawer
