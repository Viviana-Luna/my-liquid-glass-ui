'use client'

import { useMemo, type ReactNode } from 'react'
import { GlassLayer } from '../liquid-glass/glass-layer'
import { useGlassConfig } from '../provider/GlassProvider'

/* ==================== GlassPagination ==================== */

export interface GlassPaginationProps {
  readonly page: number
  readonly totalPages: number
  readonly onPageChange: (page: number) => void
  readonly siblingCount?: number
  readonly size?: 'sm' | 'md'
  readonly className?: string
}

function buildPages(current: number, total: number, siblings: number): (number | 'ellipsis')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const left = Math.max(2, current - siblings)
  const right = Math.min(total - 1, current + siblings)
  const pages: (number | 'ellipsis')[] = [1]
  if (left > 2) pages.push('ellipsis')
  for (let i = left; i <= right; i++) pages.push(i)
  if (right < total - 1) pages.push('ellipsis')
  pages.push(total)
  return pages
}

export function GlassPagination({
  page,
  totalPages,
  onPageChange,
  siblingCount = 1,
  size = 'md',
  className = '',
}: GlassPaginationProps) {
  const { isDark } = useGlassConfig()
  const items = useMemo(
    () => buildPages(page, Math.max(1, totalPages), siblingCount),
    [page, siblingCount, totalPages],
  )
  const btnCls = size === 'sm' ? 'h-8 min-w-8 px-2.5 text-xs' : 'h-9 min-w-9 px-3 text-xs'

  return (
    <nav aria-label="Pagination" className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        data-glass-host=""
        className={`relative inline-flex cursor-pointer items-center justify-center rounded-full border font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-35 ${btnCls} ${
          isDark ? 'border-white/12 bg-white/[0.05]' : 'border-black/10 bg-black/[0.04]'
        }`}
      >
        <GlassLayer material="clear" tint={isDark ? 0.5 : 0.7} blur={8} pull={false} />
        ‹ Prev
      </button>

      {items.map((item, idx) =>
        item === 'ellipsis' ? (
          <span key={`e-${idx}`} className="px-1 text-xs opacity-45 select-none">
            •••
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-current={item === page ? 'page' : undefined}
            onClick={() => onPageChange(item)}
            data-glass-host=""
            className={`relative inline-flex cursor-pointer items-center justify-center rounded-full border font-mono font-semibold tabular-nums ${btnCls} ${
              item === page
                ? 'border-[#3291FF]/50 bg-[#0066FF] text-white'
                : isDark
                  ? 'border-white/12 bg-white/[0.05] text-neutral-200 hover:bg-white/10'
                  : 'border-black/10 bg-black/[0.04] text-neutral-700 hover:bg-black/8'
            }`}
          >
            <GlassLayer
              material={item === page ? 'tinted' : 'clear'}
              tint={isDark ? 0.5 : 0.7}
              blur={8}
              pull={false}
            />
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        data-glass-host=""
        className={`relative inline-flex cursor-pointer items-center justify-center rounded-full border font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-35 ${btnCls} ${
          isDark ? 'border-white/12 bg-white/[0.05]' : 'border-black/10 bg-black/[0.04]'
        }`}
      >
        <GlassLayer material="clear" tint={isDark ? 0.5 : 0.7} blur={8} pull={false} />
        Next ›
      </button>
    </nav>
  )
}

/* ==================== GlassBreadcrumb ==================== */

export interface GlassBreadcrumbItem {
  readonly key?: string
  readonly label: ReactNode
  readonly icon?: ReactNode
  readonly href?: string
  readonly onClick?: () => void
}

export interface GlassBreadcrumbProps {
  readonly items: readonly GlassBreadcrumbItem[]
  readonly separator?: ReactNode
  readonly pill?: boolean
  readonly className?: string
}

export function GlassBreadcrumb({
  items,
  separator = '/',
  pill = true,
  className = '',
}: GlassBreadcrumbProps) {
  const { isDark } = useGlassConfig()

  return (
    <nav
      aria-label="Breadcrumb"
      data-glass-host={pill ? '' : undefined}
      className={`relative inline-flex flex-wrap items-center gap-1.5 text-xs ${
        pill
          ? `rounded-full border px-3.5 py-1.5 ${
              isDark ? 'border-white/12 bg-white/[0.05]' : 'border-black/10 bg-black/[0.04]'
            }`
          : ''
      } ${className}`}
    >
      {pill && <GlassLayer material="clear" tint={isDark ? 0.52 : 0.75} blur={10} swell={false} />}
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1
        const inner = (
          <span className="inline-flex items-center gap-1.5">
            {item.icon}
            <span>{item.label}</span>
          </span>
        )
        return (
          <span key={item.key ?? idx} className="inline-flex items-center gap-1.5">
            {idx > 0 && <span className="opacity-35 select-none">{separator}</span>}
            {isLast ? (
              <span aria-current="page" className="font-semibold">
                {inner}
              </span>
            ) : item.href ? (
              <a
                href={item.href}
                onClick={item.onClick}
                className="opacity-65 transition-opacity hover:opacity-100"
              >
                {inner}
              </a>
            ) : (
              <button
                type="button"
                onClick={item.onClick}
                className="cursor-pointer opacity-65 transition-opacity hover:opacity-100"
              >
                {inner}
              </button>
            )}
          </span>
        )
      })}
    </nav>
  )
}

/* ==================== GlassKbd ==================== */

export interface GlassKbdProps {
  readonly keys?: readonly string[]
  readonly children?: ReactNode
  readonly className?: string
}

export function GlassKbd({ keys, children, className = '' }: GlassKbdProps) {
  const { isDark } = useGlassConfig()
  const list = keys ?? (typeof children === 'string' ? [children] : null)

  if (!list) {
    return (
      <kbd
        className={`inline-flex h-6 min-w-6 items-center justify-center rounded-lg border px-1.5 font-mono text-[11px] font-medium shadow-xs ${
          isDark
            ? 'border-white/20 bg-white/10 text-neutral-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_2px_0_rgba(0,0,0,0.45)]'
            : 'border-black/14 bg-white/90 text-neutral-800 shadow-[inset_0_1px_0_#fff,0_2px_0_rgba(0,0,0,0.08)]'
        } ${className}`}
      >
        {children}
      </kbd>
    )
  }

  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      {list.map((k, i) => (
        <kbd
          key={i}
          className={`inline-flex h-6 min-w-6 items-center justify-center rounded-lg border px-1.5 font-mono text-[11px] font-medium ${
            isDark
              ? 'border-white/20 bg-white/10 text-neutral-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_2px_0_rgba(0,0,0,0.45)]'
              : 'border-black/14 bg-white/90 text-neutral-800 shadow-[inset_0_1px_0_#fff,0_2px_0_rgba(0,0,0,0.08)]'
          }`}
        >
          {k}
        </kbd>
      ))}
    </span>
  )
}
