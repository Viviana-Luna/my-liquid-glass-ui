'use client'

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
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
  /** 直接将事件绑定到唯一子元素上，避免额外的 `inline-flex` 包裹破坏外层布局。 */
  readonly asChild?: boolean
  /** 包裹触发元素的类名（仅 `asChild={false}` 时生效）。 */
  readonly triggerClassName?: string
  readonly className?: string
  readonly children: ReactNode
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') ref(value)
  else if (ref && typeof ref === 'object' && 'current' in ref) {
    ;(ref as { current: T | null }).current = value
  }
}

export function GlassTooltip({
  content,
  shortcut,
  side = 'top',
  delay = 140,
  disabled = false,
  asChild = false,
  triggerClassName = 'inline-flex',
  className = '',
  children,
}: GlassTooltipProps) {
  const id = useId()
  const { isDark } = useGlassConfig()
  const triggerRef = useRef<HTMLElement | null>(null)
  const bubbleRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<number>(0)
  const [open, setOpen] = useState(false)
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: -9999, left: -9999 })

  const hasContent = content !== undefined && content !== null && content !== '' && content !== false

  const showTooltip = () => {
    if (disabled || !hasContent) return
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setOpen(true), delay)
  }

  const hideTooltip = () => {
    window.clearTimeout(timerRef.current)
    setOpen(false)
  }

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  useEffect(() => {
    if (disabled || !hasContent) setOpen(false)
  }, [disabled, hasContent])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') hideTooltip()
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => document.removeEventListener('keydown', onKeyDown, true)
  }, [open])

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

  let triggerNode: ReactNode
  if (asChild && isValidElement(children)) {
    const child = Children.only(children) as ReactElement<{
      ref?: Ref<HTMLElement>
      'aria-describedby'?: string
      onMouseEnter?: (e: MouseEvent<HTMLElement>) => void
      onMouseLeave?: (e: MouseEvent<HTMLElement>) => void
      onFocus?: (e: FocusEvent<HTMLElement>) => void
      onBlur?: (e: FocusEvent<HTMLElement>) => void
    }>
    const existingRef = child.props.ref
    triggerNode = cloneElement(child, {
      ref: (node: HTMLElement | null) => {
        triggerRef.current = node
        assignRef(existingRef, node)
      },
      'aria-describedby': open ? id : child.props['aria-describedby'],
      onMouseEnter: (e: MouseEvent<HTMLElement>) => {
        showTooltip()
        child.props.onMouseEnter?.(e)
      },
      onMouseLeave: (e: MouseEvent<HTMLElement>) => {
        hideTooltip()
        child.props.onMouseLeave?.(e)
      },
      onFocus: (e: FocusEvent<HTMLElement>) => {
        showTooltip()
        child.props.onFocus?.(e)
      },
      onBlur: (e: FocusEvent<HTMLElement>) => {
        hideTooltip()
        child.props.onBlur?.(e)
      },
    })
  } else {
    triggerNode = (
      <span
        ref={node => {
          triggerRef.current = node
        }}
        aria-describedby={open ? id : undefined}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        className={triggerClassName}
      >
        {children}
      </span>
    )
  }

  return (
    <>
      {triggerNode}

      {open &&
        hasContent &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={bubbleRef}
            id={id}
            role="tooltip"
            data-glass-popup=""
            style={
              {
                position: 'fixed',
                top: `${coords.top}px`,
                left: `${coords.left}px`,
                transformOrigin: originMap[side],
              } as CSSProperties
            }
            className={`pointer-events-none z-[140] inline-flex max-w-xs items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-medium shadow-md backdrop-blur-md backdrop-saturate-150 animate-[glass-in_0.16s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none ${
              isDark
                ? 'border-white/[0.16] bg-[#1c1d22]/84 text-white shadow-black/40'
                : 'border-black/[0.09] bg-white/88 text-neutral-900 shadow-black/10'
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
