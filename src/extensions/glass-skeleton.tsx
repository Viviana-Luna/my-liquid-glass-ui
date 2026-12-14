'use client'

import type { CSSProperties } from 'react'
import { useGlassConfig } from '../provider/GlassProvider'

export interface GlassSkeletonProps {
  readonly variant?: 'text' | 'circle' | 'rect' | 'card'
  readonly width?: number | string
  readonly height?: number | string
  readonly lines?: number
  readonly animated?: boolean
  readonly className?: string
  readonly style?: CSSProperties
}

function ShimmerBlock({
  isDark,
  animated,
  className = '',
  style,
}: {
  readonly isDark: boolean
  readonly animated: boolean
  readonly className?: string
  readonly style?: CSSProperties
}) {
  return (
    <div
      aria-hidden="true"
      style={style}
      className={`relative overflow-hidden border ${
        isDark
          ? 'border-white/[0.06] bg-white/[0.06]'
          : 'border-black/[0.05] bg-black/[0.06]'
      } ${className}`}
    >
      {animated && (
        <div
          className={`mlg-shimmer-bar pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent ${
            isDark ? 'via-white/[0.12]' : 'via-white/75'
          } to-transparent`}
        />
      )}
    </div>
  )
}

export function GlassSkeleton({
  variant = 'text',
  width,
  height,
  lines = 1,
  animated = true,
  className = '',
  style,
}: GlassSkeletonProps) {
  const { isDark } = useGlassConfig()

  if (variant === 'card') {
    return (
      <div
        aria-busy="true"
        className={`flex flex-col gap-3.5 rounded-2xl border p-4 backdrop-blur-md ${
          isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/8 bg-white/70'
        } ${className}`}
        style={style}
      >
        <div className="flex items-center gap-3">
          <ShimmerBlock isDark={isDark} animated={animated} className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <ShimmerBlock isDark={isDark} animated={animated} className="h-3.5 w-2/5 rounded-full" />
            <ShimmerBlock isDark={isDark} animated={animated} className="h-2.5 w-1/4 rounded-full" />
          </div>
        </div>
        <ShimmerBlock isDark={isDark} animated={animated} className="h-20 w-full rounded-xl" />
        <div className="flex flex-col gap-2">
          <ShimmerBlock isDark={isDark} animated={animated} className="h-3 w-full rounded-full" />
          <ShimmerBlock isDark={isDark} animated={animated} className="h-3 w-3/4 rounded-full" />
        </div>
      </div>
    )
  }

  if (variant === 'text' && lines > 1) {
    return (
      <div aria-busy="true" className={`flex flex-col gap-2.5 ${className}`} style={style}>
        {Array.from({ length: lines }, (_, i) => (
          <ShimmerBlock
            key={i}
            isDark={isDark}
            animated={animated}
            className={`h-3.5 rounded-full ${i === lines - 1 ? 'w-3/4' : 'w-full'}`}
          />
        ))}
      </div>
    )
  }

  const shapeCls =
    variant === 'circle'
      ? 'size-10 rounded-full'
      : variant === 'rect'
        ? 'h-24 w-full rounded-2xl'
        : 'h-3.5 w-full rounded-full'

  return (
    <ShimmerBlock
      isDark={isDark}
      animated={animated}
      className={`${shapeCls} ${className}`}
      style={{ width, height, ...style }}
    />
  )
}

export default GlassSkeleton
