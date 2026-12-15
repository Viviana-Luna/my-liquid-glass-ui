'use client'

// GlassButton — a button made of liquid glass. It swells under the pointer and grows when pressed.
// A pointer that holds it and drags away pulls it after itself, stretched like gel (`pull={false}`
// keeps it in its place).
//
//   <GlassButton icon={<ArrowRight />}>Get started</GlassButton>                     // clear glass
//   <GlassButton material="tinted" className="bg-blue-500 text-white">Save</GlassButton>
//   <GlassButton asChild><Link href="/docs">Read the docs</Link></GlassButton>       // any element
//
// Clear glass bends the page behind it. Tinted glass takes its colour from the button's
// own CSS background, so you colour it with a normal class. With `asChild` the glass goes
// on your own element (a router link, an <a>) instead of a <button>.
//
// A label or an icon that changes (Save → Saved) comes in out of a blur, letter by letter for
// plain text: that is GlassSwap of glass-layer.tsx, the same change Action Button makes.
//
// The button itself is UI SDK's: return a Promise from `onClick` and it stays pending
// (no second press, announced to screen readers) until it settles. Needs @ui-sdk/core
// and @ui-sdk/react. COPY VERBATIM. MIT.

import { Button } from '@ui-sdk/react/button'
import { Children, cloneElement, type ComponentProps, type ReactElement, type ReactNode } from 'react'

import type { GlassTempo } from './engine'
import { GlassLayer, GlassSwap, type GlassMaterial } from './glass-layer'

export type GlassButtonSize = 'sm' | 'md' | 'lg' | 'xl'

/** 按钮表面层级：`glass` 为真实液态玻璃；`primary`/`subtle`/`ghost`/`solid`/`danger` 用于浮窗或卡片内部，避免玻璃叠玻璃。 */
export type GlassButtonVariant = 'glass' | 'primary' | 'subtle' | 'ghost' | 'solid' | 'danger'

export type GlassButtonProps = {
  children?: ReactNode
  /** 表面变体：默认 `'glass'`（保持既有液态玻璃行为），浮窗内部建议使用 `'primary'` / `'subtle'` / `'ghost'` / `'solid'` / `'danger'`。 */
  variant?: GlassButtonVariant
  /** Glass look (仅在 `variant="glass"` 时生效). Default `clear`. */
  material?: GlassMaterial
  size?: GlassButtonSize
  /** An icon element (e.g. a Hugeicons icon). */
  icon?: ReactNode
  iconPosition?: 'start' | 'end'
  /** Clear glass: how much tint covers the backdrop (0–1). */
  tint?: number
  /** Hold and drag: the button follows the pointer a little way, stretches along the pull and swings back when let go. Default `true`. */
  pull?: boolean
  /** Render the glass on the single child element (e.g. a router `<Link>`) instead of a `<button>`. */
  asChild?: boolean
  /** `quick`: a label or an icon that changes comes in over 250 ms instead of about 400 (Emil Kowalski's timings). Default: the page's tempo (`setGlassTempo`), else `default`. */
  tempo?: GlassTempo
  className?: string
} & Omit<ComponentProps<typeof Button>, 'children' | 'className' | 'render'>

const sizes: Record<GlassButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5',
  md: 'h-10 gap-2 px-5 text-sm [&_svg]:size-4',
  lg: 'h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]',
  xl: 'h-16 gap-2.5 px-8 text-lg [&_svg]:size-5',
}

const compactSizes: Record<GlassButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-3 text-[12.5px] [&_svg]:size-3.5',
  md: 'h-9 gap-1.5 px-3.5 text-[13px] [&_svg]:size-4',
  lg: 'h-10 gap-2 px-4 text-sm [&_svg]:size-4',
  xl: 'h-12 gap-2 px-5 text-[15px] [&_svg]:size-[18px]',
}

type NonGlassButtonVariant = Exclude<GlassButtonVariant, 'glass'>

const variantStyles: Record<NonGlassButtonVariant, string> = {
  primary:
    'border border-black/[0.06] bg-[#007AFF] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_1px_2px_rgba(0,122,255,0.26)] hover:bg-[#006EE6] active:bg-[#0060C7] dark:border-white/[0.14] dark:bg-[#0A84FF] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_1px_3px_rgba(0,0,0,0.35)] dark:hover:bg-[#1E8FFF]',
  subtle:
    'border border-black/[0.09] bg-white/75 text-neutral-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_1px_2px_rgba(15,23,42,0.04)] hover:bg-white/95 active:bg-black/[0.05] dark:border-white/[0.11] dark:bg-white/[0.075] dark:text-neutral-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/[0.125] dark:active:bg-white/[0.16]',
  ghost:
    'border border-transparent bg-transparent text-neutral-600 hover:bg-black/[0.05] hover:text-neutral-950 active:bg-black/[0.08] dark:text-neutral-300 dark:hover:bg-white/[0.08] dark:hover:text-white',
  solid:
    'border border-transparent bg-neutral-900 text-white hover:bg-neutral-800 active:bg-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:active:bg-neutral-300',
  danger:
    'border border-rose-500/22 bg-rose-500/[0.08] text-rose-600 hover:bg-rose-500/[0.14] active:bg-rose-500/[0.18] dark:border-rose-400/25 dark:bg-rose-500/[0.12] dark:text-rose-300 dark:hover:bg-rose-500/[0.20]',
}

// The look before the glass draws (first paint, and the permanent look without WebGL2).
const fallback: Record<GlassMaterial, string> = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear:
    'border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900',
  tinted: '',
}

export function GlassButton({
  children,
  variant = 'glass',
  material = 'clear',
  size = 'md',
  icon,
  iconPosition = 'end',
  tint,
  pull = true,
  asChild = false,
  tempo,
  className = '',
  type = 'button',
  ...rest
}: GlassButtonProps) {
  const isGlass = variant === 'glass'
  // A pill unless you bring your own corners: any `rounded-*` class replaces default corners
  // (the stylesheet's order, not the class order, would otherwise decide which one wins).
  const own = asChild ? `${(Children.only(children) as ReactElement<{ className?: string }>).props.className ?? ''} ${className}` : className
  const corners = /(^|\s)!?rounded-/.test(own) ? '' : isGlass ? 'rounded-full' : 'rounded-[9px]'
  const surfaceCls = isGlass ? `${sizes[size]} ${fallback[material]}` : `transition-colors ${compactSizes[size]} ${variantStyles[variant]}`
  const classes = `inline-flex shrink-0 cursor-pointer items-center justify-center ${corners} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${surfaceCls}`

  const renderContent = (label: ReactNode) => {
    if (!isGlass) {
      return (
        <>
          {icon && iconPosition === 'start' && icon}
          {label}
          {icon && iconPosition === 'end' && icon}
        </>
      )
    }
    return (
      <>
        <GlassLayer material={material} tint={tint} pull={pull} />
        {/* A label or an icon that changes comes in out of a blur, as in every glass button (GlassSwap). */}
        {icon && iconPosition === 'start' && <GlassSwap>{icon}</GlassSwap>}
        <GlassSwap>{label}</GlassSwap>
        {icon && iconPosition === 'end' && <GlassSwap>{icon}</GlassSwap>}
      </>
    )
  }

  const hostAttrs = isGlass ? { 'data-glass-host': '', 'data-glass-tempo': tempo } : {}

  if (asChild) {
    const child = Children.only(children) as ReactElement<{ className?: string; children?: ReactNode }>
    return cloneElement(
      child,
      { ...rest, ...hostAttrs, className: `${classes} ${child.props.className ?? ''} ${className}` } as Record<string, unknown>,
      renderContent(child.props.children),
    )
  }
  return (
    <Button {...hostAttrs} type={type} className={`${classes} ${className}`} {...rest}>
      {renderContent(children)}
    </Button>
  )
}

export default GlassButton
