'use client'

import { Children, useState, type ReactNode } from 'react'
import { useGlassConfig } from '../provider/GlassProvider'

export type GlassAvatarStatus = 'online' | 'busy' | 'away' | 'offline'
export type GlassAvatarSize = 'sm' | 'md' | 'lg' | 'xl'

export interface GlassAvatarProps {
  readonly src?: string
  readonly alt?: string
  readonly name?: string
  readonly fallback?: ReactNode
  readonly size?: GlassAvatarSize
  readonly shape?: 'circle' | 'squircle'
  readonly status?: GlassAvatarStatus
  readonly gradient?: string
  readonly className?: string
}

const SIZE_MAP: Record<GlassAvatarSize, { readonly box: string; readonly dot: string }> = {
  sm: { box: 'size-8 text-xs', dot: 'size-2' },
  md: { box: 'size-10 text-sm', dot: 'size-2.5' },
  lg: { box: 'size-12 text-base', dot: 'size-3' },
  xl: { box: 'size-16 text-lg', dot: 'size-3.5' },
}

const STATUS_COLORS: Record<GlassAvatarStatus, string> = {
  online: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]',
  busy: 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.75)]',
  away: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.75)]',
  offline: 'bg-neutral-400',
}

function getInitials(name?: string): string {
  if (!name) return '?'
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]
  if (!first) return '?'
  if (parts.length === 1) return first.slice(0, 2).toUpperCase()
  const last = parts[parts.length - 1] ?? ''
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
}

export function GlassAvatar({
  src,
  alt,
  name,
  fallback,
  size = 'md',
  shape = 'circle',
  status,
  gradient = 'from-sky-500/80 to-indigo-600/80',
  className = '',
}: GlassAvatarProps) {
  const { isDark } = useGlassConfig()
  const [imgFailed, setImgFailed] = useState(false)
  const sz = SIZE_MAP[size]
  const radius = shape === 'circle' ? 'rounded-full' : 'rounded-2xl'

  return (
    <span className={`relative inline-flex shrink-0 select-none ${sz.box} ${className}`}>
      <span
        className={`relative flex size-full items-center justify-center overflow-hidden border font-semibold backdrop-blur-md ${radius} ${
          isDark
            ? 'border-white/22 bg-white/10 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)]'
            : 'border-black/12 bg-black/5 text-neutral-800 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]'
        }`}
      >
        {src && !imgFailed ? (
          <img
            src={src}
            alt={alt ?? name ?? 'Avatar'}
            onError={() => setImgFailed(true)}
            className="size-full object-cover"
          />
        ) : (
          <span
            className={`flex size-full items-center justify-center bg-gradient-to-br text-white ${gradient}`}
          >
            {fallback ?? getInitials(name ?? alt)}
          </span>
        )}
      </span>

      {status && (
        <span
          aria-label={`Status: ${status}`}
          className={`absolute right-0 bottom-0 rounded-full ring-2 ${
            isDark ? 'ring-[#0d0d10]' : 'ring-white'
          } ${sz.dot} ${STATUS_COLORS[status]}`}
        />
      )}
    </span>
  )
}

export interface GlassAvatarGroupProps {
  readonly max?: number
  readonly size?: GlassAvatarSize
  readonly className?: string
  readonly children: ReactNode
}

export function GlassAvatarGroup({
  max = 4,
  size = 'md',
  className = '',
  children,
}: GlassAvatarGroupProps) {
  const { isDark } = useGlassConfig()
  const list = Children.toArray(children)
  const shown = list.slice(0, max)
  const extra = list.length - shown.length
  const sz = SIZE_MAP[size]

  return (
    <div className={`inline-flex items-center -space-x-2.5 ${className}`}>
      {shown.map((child, idx) => (
        <span
          key={idx}
          className={`inline-flex rounded-full ring-2 ${isDark ? 'ring-[#0d0d10]' : 'ring-white'}`}
        >
          {child}
        </span>
      ))}
      {extra > 0 && (
        <span
          className={`inline-flex items-center justify-center rounded-full border font-semibold backdrop-blur-xl ring-2 ${
            sz.box
          } ${
            isDark
              ? 'border-white/20 bg-neutral-900/85 text-white ring-[#0d0d10]'
              : 'border-black/12 bg-white/90 text-neutral-800 ring-white'
          }`}
        >
          +{extra}
        </span>
      )}
    </div>
  )
}

export default GlassAvatar
