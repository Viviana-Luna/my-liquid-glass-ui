'use client'

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlassConfig } from '../provider/GlassProvider'

export type GlassTooltipSide = 'top' | 'bottom' | 'left' | 'right'

export interface GlassTooltipProps {
  /** 悬浮提示内容。 */
  readonly content: ReactNode
  /** 可选快捷键徽标（如 "⌘K"、"⇧⌘P"）。 */
  readonly shortcut?: string
  /** 弹出方位，默认 'top'。 */
  readonly side?: GlassTooltipSide
  /** 悬浮延迟毫秒数，默认 140ms。 */
  readonly delay?: number
  /** 禁用提示。 */
  readonly disabled?: boolean
  readonly className?: string
  readonly children: ReactNode
}

export function GlassTooltip({
  content,
  shortcut,
  side = 'top',
  delay = 140,
  disabled = false,
  className = '',
  children,
}: GlassTooltipProps) {
  const id = useId()
  const { isDark } = useGlassConfig()
  const triggerRef = useRef<HTMLSpanElement>(null)
  const bubbleRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<number>(0)
  const [open, setOpen] = useState(false)
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: -9999, left: -9999 })

  const showTooltip = () => {
    if (disabled) return
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setOpen(true), delay)
  }

  const hideTooltip = () => {
    window.clearTimeout(timerRef.current)
    setOpen(false)
  }

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  useLayoutEffect(() => {
    if (!open || !triggerRef.current || !bubbleRef.current) return
    const updatePosition = () => {
      const tr = triggerRef.current?.getBoundingClientRect()
      const br = bubbleRef.current?.getBoundingClientRect()
      if (!tr || !br) return
      const gap = 8
      let top = 0
      let left = 0

      if (side === 'top') {
        top = tr.top - br.height - gap
        left = tr.left + tr.width / 2 - br.width / 2
      } else if (side === 'bottom') {
        top = tr.bottom + gap
        left = tr.left + tr.width / 2 - br.width / 2
      } else if (side === 'left') {
        top = tr.top + tr.height / 2 - br.height / 2
        left = tr.left - br.width - gap
      } else {
        top = tr.top + tr.height / 2 - br.height / 2
        left = tr.right + gap
      }

      const pad = 8
      left = Math.max(pad, Math.min(window.innerWidth - br.width - pad, left))
      top = Math.max(pad, Math.min(window.innerHeight - br.height - pad, top))
      setCoords({ top, left })
    }

    updatePosition()
    window.addEventListener('scroll', updatePosition, true)
    window.addEventListener('resize', updatePosition)
    return () => {
      window.removeEventListener('scroll', updatePosition, true)
      window.removeEventListener('resize', updatePosition)
    }
  }, [open, side, content, shortcut])

  const originMap: Record<GlassTooltipSide, string> = {
    top: 'bottom center',
    bottom: 'top center',
    left: 'center right',
    right: 'center left',
  }

  return (
    <>
      <span
        ref={triggerRef}
        aria-describedby={open ? id : undefined}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        className="inline-flex"
      >
        {children}
      </span>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={bubbleRef}
            id={id}
            role="tooltip"
            style={
              {
                position: 'fixed',
                top: `${coords.top}px`,
                left: `${coords.left}px`,
                transformOrigin: originMap[side],
              } as CSSProperties
            }
            className={`pointer-events-none z-[120] inline-flex max-w-xs items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium shadow-lg backdrop-blur-xl animate-[glass-in_0.22s_cubic-bezier(0.2,0.8,0.2,1)_both] ${
              isDark
                ? 'border-white/15 bg-neutral-900/82 text-white shadow-black/45'
                : 'border-black/10 bg-white/88 text-neutral-900 shadow-black/12'
            } ${className}`}
          >
            <span>{content}</span>
            {shortcut && (
              <kbd
                className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                  isDark
                    ? 'border-white/15 bg-white/10 text-neutral-200'
                    : 'border-black/10 bg-black/5 text-neutral-600'
                }`}
              >
                {shortcut}
              </kbd>
            )}
          </div>,
          document.body,
        )}
    </>
  )
}

export default GlassTooltip
