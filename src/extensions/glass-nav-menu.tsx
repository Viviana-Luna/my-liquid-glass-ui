'use client'

/**
 * GlassNavMenu — 克制简洁的桌面侧栏导航菜单组件（用于设置中心、工作台分类等）。
 * 保持与 Apple macOS 侧栏及官方 GlassTabs 一致的中性毛玻璃选中态，
 * 完整支持方向键导航、`aria-current="page"` 与 `data-selected` 属性钩子。
 */
import type { KeyboardEvent, ReactNode } from 'react'

export interface GlassNavMenuItem {
  readonly key: string
  readonly label: ReactNode
  readonly icon?: ReactNode
  readonly badge?: ReactNode
  readonly disabled?: boolean
}

export interface GlassNavMenuProps {
  readonly items: readonly GlassNavMenuItem[]
  readonly value: string
  readonly onValueChange: (key: string) => void
  readonly 'aria-label'?: string
  readonly className?: string
  readonly itemClassName?: string
}

export function GlassNavMenu({
  items,
  value,
  onValueChange,
  'aria-label': ariaLabel,
  className = '',
  itemClassName = '',
}: GlassNavMenuProps) {
  const enabledKeys = items.filter(i => !i.disabled).map(i => i.key)

  const handleKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (enabledKeys.length === 0) return
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'Home' && event.key !== 'End') {
      return
    }
    event.preventDefault()
    const currentIdx = enabledKeys.indexOf(value)
    let nextKey: string | undefined
    if (event.key === 'Home') nextKey = enabledKeys[0]
    else if (event.key === 'End') nextKey = enabledKeys[enabledKeys.length - 1]
    else {
      const step = event.key === 'ArrowDown' ? 1 : -1
      const nextIdx =
        currentIdx === -1
          ? 0
          : (currentIdx + step + enabledKeys.length) % enabledKeys.length
      nextKey = enabledKeys[nextIdx]
    }
    if (nextKey !== undefined) onValueChange(nextKey)
  }

  return (
    <ul
      role="list"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={`m-0 flex list-none flex-col gap-0.5 p-0 ${className}`}
    >
      {items.map(item => {
        const selected = item.key === value
        return (
          <li key={item.key} className="min-w-0">
            <button
              type="button"
              disabled={item.disabled}
              aria-current={selected ? 'page' : undefined}
              data-selected={selected ? 'true' : undefined}
              onClick={() => {
                if (!item.disabled) onValueChange(item.key)
              }}
              className={`flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-[10px] px-3 text-left text-[13px] font-medium transition-colors outline-none select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0 ${
                selected
                  ? 'bg-black/[0.075] text-neutral-950 dark:bg-white/[0.11] dark:text-white'
                  : 'text-neutral-600 hover:bg-black/[0.04] hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-white'
              } ${itemClassName}`}
            >
              {item.icon && (
                <span aria-hidden className="flex shrink-0 items-center justify-center opacity-80">
                  {item.icon}
                </span>
              )}
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span className="shrink-0 rounded-full bg-current/10 px-1.5 py-0.5 text-[10px] font-semibold">
                  {item.badge}
                </span>
              )}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default GlassNavMenu
