'use client'

/**
 * GlassContextMenu — 桌面级右键/锚点上下文菜单组件。
 * 与官方 GlassDropdownMenu / GlassDialog 共用同一套 PANE 光学参数与中性磨砂玻璃表面，
 * 支持右键触发、受控坐标、视口防溢出、键盘上下选择与 Escape / 外部点击关闭。
 */
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { GlassCard } from '../liquid-glass/glass-card'
import type { GlassOptics } from '../liquid-glass/glass-layer'

export interface GlassContextMenuItem {
  readonly key: string
  readonly type?: 'item' | 'divider'
  readonly label?: ReactNode
  readonly icon?: ReactNode
  readonly shortcut?: string
  readonly disabled?: boolean
  readonly danger?: boolean
  readonly onSelect?: () => void
}

export interface GlassContextMenuProps {
  /** 菜单项列表（支持普通项、危险项与分割线）。 */
  readonly items: readonly GlassContextMenuItem[]
  /** 统一点击回调（若某一项同时定义了 `onSelect`，两者都会执行）。 */
  readonly onSelect?: (key: string) => void
  /** 是否禁用触发。 */
  readonly disabled?: boolean
  /** 触发方式，默认 `'contextMenu'`（右键）。 */
  readonly trigger?: 'contextMenu' | 'click'
  /** 菜单面板自定义类名。 */
  readonly menuClassName?: string
  /** 包裹触发区域的类名（默认 `contents`，不破坏外层 flex/grid 布局）。 */
  readonly wrapperClassName?: string
  readonly children: ReactNode
}

const MENU_OPTICS: GlassOptics = {
  borderColor: '#000000',
  borderAlpha: 0.08,
  borderWidth: 0.3,
  frostMix: 0.89,
  frostEdge: 1.15,
  bendDepth: 0.7,
  bendCurve: 12,
  dark: {
    tintColor: '#000000',
    tint: 0.68,
    borderColor: '#ffffff',
    borderAlpha: 0.55,
  },
}

export function GlassContextMenu({
  items,
  onSelect,
  disabled = false,
  trigger = 'contextMenu',
  menuClassName = '',
  wrapperClassName = 'contents',
  children,
}: GlassContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [anchor, setAnchor] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [pos, setPos] = useState<{ left: number; top: number }>({ left: -9999, top: -9999 })
  const [activeIndex, setActiveIndex] = useState<number>(-1)

  const actionableIndices = items
    .map((item, idx) => (item.type !== 'divider' && !item.disabled ? idx : -1))
    .filter(idx => idx !== -1)

  const close = useCallback(() => {
    setOpen(false)
    setActiveIndex(-1)
  }, [])

  const openAt = (x: number, y: number) => {
    if (disabled || items.length === 0) return
    setAnchor({ x, y })
    setPos({ left: x, top: y })
    setActiveIndex(-1)
    setOpen(true)
  }

  const handleContextMenu = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (trigger !== 'contextMenu' || disabled || items.length === 0) return
    e.preventDefault()
    e.stopPropagation()
    openAt(e.clientX, e.clientY)
  }

  const handleClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (trigger !== 'click' || disabled || items.length === 0) return
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    openAt(rect.left, rect.bottom + 6)
  }

  useLayoutEffect(() => {
    if (!open || !menuRef.current) return
    const rect = menuRef.current.getBoundingClientRect()
    const pad = 8
    const left = Math.max(pad, Math.min(anchor.x, window.innerWidth - rect.width - pad))
    const top = Math.max(pad, Math.min(anchor.y, window.innerHeight - rect.height - pad))
    setPos({ left, top })
  }, [anchor.x, anchor.y, open, items.length])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        close()
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }
      if (actionableIndices.length === 0) return
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        const curPos = actionableIndices.indexOf(activeIndex)
        const step = event.key === 'ArrowDown' ? 1 : -1
        const nextPos =
          curPos === -1
            ? step > 0
              ? 0
              : actionableIndices.length - 1
            : (curPos + step + actionableIndices.length) % actionableIndices.length
        const nextIdx = actionableIndices[nextPos]
        if (nextIdx !== undefined) setActiveIndex(nextIdx)
      } else if (event.key === 'Enter' && activeIndex >= 0) {
        const chosen = items[activeIndex]
        if (chosen && chosen.type !== 'divider' && !chosen.disabled) {
          event.preventDefault()
          chosen.onSelect?.()
          onSelect?.(chosen.key)
          close()
        }
      }
    }
    const onScrollOrResize = () => close()

    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('resize', onScrollOrResize)
    window.addEventListener('scroll', onScrollOrResize, true)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('scroll', onScrollOrResize, true)
    }
  }, [actionableIndices, activeIndex, close, items, onSelect, open])

  return (
    <>
      <div
        className={wrapperClassName}
        onContextMenu={handleContextMenu}
        onClick={handleClick}
      >
        {children}
      </div>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            data-glass-popup=""
            data-glass-skip=""
            role="menu"
            style={{
              position: 'fixed',
              left: `${pos.left}px`,
              top: `${pos.top}px`,
              zIndex: 140,
            }}
            className="animate-[glass-in_0.16s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none"
          >
            <GlassCard
              tint={0.68}
              blur={12}
              optics={MENU_OPTICS}
              className={`min-w-44 rounded-2xl p-1.5 text-[13px] outline-none ${menuClassName}`}
            >
              <div className="flex flex-col gap-0.5">
                {items.map((item, idx) => {
                  if (item.type === 'divider') {
                    return (
                      <div
                        key={item.key}
                        role="separator"
                        className="mx-2.5 my-1 h-px bg-current/12"
                      />
                    )
                  }
                  const highlighted = activeIndex === idx
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="menuitem"
                      disabled={item.disabled}
                      onMouseEnter={() => {
                        if (!item.disabled) setActiveIndex(idx)
                      }}
                      onClick={event => {
                        event.stopPropagation()
                        if (item.disabled) return
                        item.onSelect?.()
                        onSelect?.(item.key)
                        close()
                      }}
                      className={`flex h-8 w-full cursor-pointer items-center gap-2 rounded-[10px] px-2.5 text-left font-medium whitespace-nowrap outline-none transition-colors select-none disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-3.5 [&_svg]:shrink-0 ${
                        highlighted ? 'bg-current/10' : 'hover:bg-current/10'
                      } ${
                        item.danger
                          ? 'text-[#ff383c] dark:text-[#ff453a]'
                          : 'text-neutral-900 dark:text-white'
                      }`}
                    >
                      {item.icon && <span className="flex shrink-0 opacity-80">{item.icon}</span>}
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                      {item.shortcut && (
                        <kbd className="ml-2 font-mono text-[11px] opacity-50">{item.shortcut}</kbd>
                      )}
                    </button>
                  )
                })}
              </div>
            </GlassCard>
          </div>,
          document.body,
        )}
    </>
  )
}

export default GlassContextMenu
