'use client'

import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { GlassLayer } from '../liquid-glass/glass-layer'
import { useGlassConfig } from '../provider/GlassProvider'
import { GlassTextSwap } from './glass-number-roll'

/* ==================== 类型定义 ==================== */

export type ReasoningEffortLevel =
  | 'off'
  | 'minimal'
  | 'low'
  | 'medium'
  | 'high'
  | 'xhigh'
  | 'max'

export interface ReasoningEffortOption {
  readonly value: ReasoningEffortLevel
  readonly label: string
  readonly description?: string
  readonly budgetTokens?: number
}

export const DEFAULT_REASONING_OPTIONS: readonly ReasoningEffortOption[] = [
  { value: 'off', label: 'Off', description: '关闭思考预算，直接输出回复', budgetTokens: 0 },
  { value: 'low', label: 'Low', description: '轻量快速推理与基础校验', budgetTokens: 2048 },
  { value: 'medium', label: 'Medium', description: '均衡多步规划与常规编码', budgetTokens: 8192 },
  { value: 'high', label: 'High', description: '深度架构推演与边界条件验证', budgetTokens: 16384 },
  { value: 'xhigh', label: 'Xhigh', description: '超高强度星芒算力与长周期自主探索', budgetTokens: 32768 },
]

type TierVisualTheme = {
  readonly labelColor: string
  readonly labelShadow: string
  readonly cardBorder: string
  readonly cardAmbient: string
  readonly fillGradient: string
  readonly thumbHalo: string
  readonly thumbRing: string
  readonly cometSpeed: number
  readonly cometCount: number
  readonly starCount: number
  readonly bokehCount: number
  readonly warmHeadRatio: number
}

const TIER_THEMES: Record<ReasoningEffortLevel, TierVisualTheme> = {
  off: {
    labelColor: '#94a3b8',
    labelShadow: 'none',
    cardBorder: 'rgba(148, 163, 184, 0.22)',
    cardAmbient: 'radial-gradient(circle at 88% 50%, rgba(148,163,184,0.06), transparent 60%)',
    fillGradient: 'linear-gradient(90deg, #1e2433 0%, #2a3142 100%)',
    thumbHalo: '0 0 10px rgba(148, 163, 184, 0.25)',
    thumbRing: 'rgba(203, 213, 225, 0.65)',
    cometSpeed: 0,
    cometCount: 0,
    starCount: 0,
    bokehCount: 0,
    warmHeadRatio: 0,
  },
  minimal: {
    labelColor: '#60a5fa',
    labelShadow: '0 0 14px rgba(96, 165, 250, 0.35)',
    cardBorder: 'rgba(96, 165, 250, 0.42)',
    cardAmbient: 'radial-gradient(circle at 88% 50%, rgba(59,130,246,0.14), transparent 62%)',
    fillGradient: 'linear-gradient(90deg, #1e1b4b 0%, #2563eb 65%, #38bdf8 100%)',
    thumbHalo: '0 0 18px 5px rgba(56, 189, 248, 0.55), 0 0 32px 10px rgba(37, 99, 235, 0.28)',
    thumbRing: 'rgba(125, 211, 252, 0.9)',
    cometSpeed: 42,
    cometCount: 8,
    starCount: 5,
    bokehCount: 6,
    warmHeadRatio: 0.1,
  },
  low: {
    labelColor: '#38bdf8',
    labelShadow: '0 0 14px rgba(56, 189, 248, 0.38)',
    cardBorder: 'rgba(56, 189, 248, 0.48)',
    cardAmbient: 'radial-gradient(circle at 88% 50%, rgba(14,165,233,0.16), transparent 62%)',
    fillGradient: 'linear-gradient(90deg, #24175c 0%, #4338ca 48%, #0ea5e9 85%, #38bdf8 100%)',
    thumbHalo: '0 0 20px 6px rgba(56, 189, 248, 0.62), 0 0 36px 12px rgba(14, 165, 233, 0.32)',
    thumbRing: 'rgba(186, 230, 253, 0.95)',
    cometSpeed: 64,
    cometCount: 12,
    starCount: 7,
    bokehCount: 8,
    warmHeadRatio: 0.15,
  },
  medium: {
    labelColor: '#a855f7',
    labelShadow: '0 0 16px rgba(168, 85, 247, 0.42)',
    cardBorder: 'rgba(168, 85, 247, 0.55)',
    cardAmbient: 'radial-gradient(circle at 88% 50%, rgba(168,85,247,0.18), transparent 62%)',
    fillGradient:
      'linear-gradient(90deg, #311468 0%, #6d3cc7 42%, #9d5cf6 78%, #c084fc 100%)',
    thumbHalo: '0 0 22px 7px rgba(192, 132, 252, 0.68), 0 0 40px 14px rgba(147, 51, 234, 0.36)',
    thumbRing: 'rgba(233, 213, 255, 0.95)',
    cometSpeed: 92,
    cometCount: 16,
    starCount: 10,
    bokehCount: 11,
    warmHeadRatio: 0.25,
  },
  high: {
    labelColor: '#f472b6',
    labelShadow: '0 0 16px rgba(244, 114, 182, 0.45)',
    cardBorder: 'rgba(236, 72, 153, 0.62)',
    cardAmbient: 'radial-gradient(circle at 88% 50%, rgba(236,72,153,0.20), transparent 64%)',
    fillGradient:
      'linear-gradient(90deg, #391573 0%, #783ED6 32%, #AF62F0 58%, #D95B96 82%, #fb7185 100%)',
    thumbHalo: '0 0 24px 8px rgba(244, 114, 182, 0.75), 0 0 44px 16px rgba(217, 70, 239, 0.4)',
    thumbRing: 'rgba(251, 207, 232, 0.95)',
    cometSpeed: 125,
    cometCount: 21,
    starCount: 12,
    bokehCount: 14,
    warmHeadRatio: 0.45,
  },
  xhigh: {
    labelColor: '#f5b82e',
    labelShadow: '0 0 18px rgba(245, 184, 46, 0.42)',
    cardBorder: 'rgba(218, 160, 48, 0.72)',
    cardAmbient:
      'radial-gradient(circle at 90% 58%, rgba(245, 179, 36, 0.24) 0%, rgba(234, 105, 48, 0.10) 36%, transparent 68%)',
    fillGradient:
      'linear-gradient(90deg, #3b1778 0%, #713cd4 24%, #a864f2 47%, #c962b5 64%, #e25f58 80%, #f0882a 91%, #fbbf24 100%)',
    thumbHalo:
      '0 0 18px 6px rgba(251, 191, 36, 0.92), 0 0 36px 14px rgba(245, 158, 11, 0.52), 0 0 54px 22px rgba(234, 88, 12, 0.26)',
    thumbRing: '#fde047',
    cometSpeed: 156,
    cometCount: 26,
    starCount: 15,
    bokehCount: 16,
    warmHeadRatio: 0.65,
  },
  max: {
    labelColor: '#fde047',
    labelShadow: '0 0 20px rgba(253, 224, 71, 0.55)',
    cardBorder: 'rgba(250, 204, 21, 0.85)',
    cardAmbient:
      'radial-gradient(circle at 90% 58%, rgba(250, 204, 21, 0.28) 0%, rgba(244, 114, 182, 0.12) 40%, transparent 70%)',
    fillGradient:
      'linear-gradient(90deg, #3b1778 0%, #713cd4 22%, #a864f2 44%, #d95b96 63%, #ea6930 81%, #facc15 94%, #fef08a 100%)',
    thumbHalo:
      '0 0 20px 7px rgba(253, 224, 71, 0.96), 0 0 42px 16px rgba(245, 158, 11, 0.6), 0 0 64px 24px rgba(236, 72, 153, 0.32)',
    thumbRing: '#fef08a',
    cometSpeed: 185,
    cometCount: 30,
    starCount: 18,
    bokehCount: 18,
    warmHeadRatio: 0.75,
  },
}

/* ==================== 星芒流星粒子 Canvas 图层 ==================== */

type CometParticle = {
  x: number
  y: number
  len: number
  r: number
  speedMul: number
  alpha: number
  warm: boolean
}

type StarParticle = {
  x: number
  y: number
  r: number
  phase: number
  twinkleSpeed: number
  driftSpeed: number
  warm: boolean
  paired: boolean
}

type BokehParticle = {
  x: number
  y: number
  r: number
  alpha: number
  driftSpeed: number
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
  alpha: number,
) {
  if (alpha <= 0.02 || r <= 0.3) return
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(cx, cy - r)
  ctx.quadraticCurveTo(cx, cy, cx + r, cy)
  ctx.quadraticCurveTo(cx, cy, cx, cy + r)
  ctx.quadraticCurveTo(cx, cy, cx - r, cy)
  ctx.quadraticCurveTo(cx, cy, cx, cy - r)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function StarlightCometCanvas({
  theme,
  active,
}: {
  readonly theme: TierVisualTheme
  readonly active: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const themeRef = useRef(theme)
  themeRef.current = theme

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active || theme.cometCount === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    let visible = true
    let rafId = 0
    let lastTime = performance.now()

    const comets: CometParticle[] = []
    const stars: StarParticle[] = []
    const bokehs: BokehParticle[] = []

    const seedAll = (w: number, h: number) => {
      comets.length = 0
      stars.length = 0
      bokehs.length = 0
      const t = themeRef.current
      const safeW = Math.max(w, 80)
      const safeH = Math.max(h, 28)

      for (let i = 0; i < 30; i++) {
        comets.push({
          x: Math.random() * safeW,
          y: 5 + Math.random() * (safeH - 10),
          len: 16 + Math.random() * 28,
          r: 1.4 + Math.random() * 1.7,
          speedMul: 0.65 + Math.random() * 0.75,
          alpha: 0.55 + Math.random() * 0.42,
          warm: Math.random() < t.warmHeadRatio,
        })
      }

      for (let i = 0; i < 18; i++) {
        stars.push({
          x: 10 + Math.random() * Math.max(20, safeW - 20),
          y: 5 + Math.random() * (safeH - 10),
          r: 3.2 + Math.random() * 3.4,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1.8 + Math.random() * 2.4,
          driftSpeed: 10 + Math.random() * 18,
          warm: Math.random() < 0.55,
          paired: i % 5 === 0,
        })
      }

      for (let i = 0; i < 18; i++) {
        bokehs.push({
          x: Math.random() * safeW,
          y: 4 + Math.random() * (safeH - 8),
          r: 1.6 + Math.random() * 2.6,
          alpha: 0.16 + Math.random() * 0.28,
          driftSpeed: 14 + Math.random() * 24,
        })
      }
    }

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(rect.width))
      const h = Math.max(1, Math.round(rect.height))
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr
        canvas.height = h * dpr
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        if (comets.length === 0) seedAll(w, h)
      }
      return { w, h }
    }

    const paintFrame = (now: number) => {
      rafId = 0
      const dt = reduced ? 0 : Math.min(0.05, Math.max(0, (now - lastTime) / 1000))
      lastTime = now

      const { w, h } = syncSize()
      const t = themeRef.current
      ctx.clearRect(0, 0, w, h)

      // 1. 底层柔焦散景圆点
      const bCount = Math.min(t.bokehCount, bokehs.length)
      for (let i = 0; i < bCount; i++) {
        const b = bokehs[i]
        if (!b) continue
        b.x += b.driftSpeed * dt
        if (b.x - b.r > w) {
          b.x = -b.r
          b.y = 4 + Math.random() * Math.max(8, h - 8)
        }
        ctx.save()
        ctx.globalAlpha = b.alpha
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // 2. 水平流光彗星拖尾（——●）
      const cCount = Math.min(t.cometCount, comets.length)
      for (let i = 0; i < cCount; i++) {
        const c = comets[i]
        if (!c) continue
        c.x += t.cometSpeed * c.speedMul * dt
        if (c.x - c.len > w + 6) {
          c.x = -4 - Math.random() * 24
          c.y = 5 + Math.random() * Math.max(8, h - 10)
          c.warm = Math.random() < t.warmHeadRatio
        }

        const useWarm = c.warm && c.x > w * 0.35
        const headColor = useWarm ? '#fef08a' : '#ffffff'
        const tailRgb = useWarm ? '254, 240, 138' : '255, 255, 255'

        const grad = ctx.createLinearGradient(c.x - c.len, c.y, c.x, c.y)
        grad.addColorStop(0, `rgba(${tailRgb}, 0)`)
        grad.addColorStop(0.65, `rgba(${tailRgb}, ${(c.alpha * 0.38).toFixed(3)})`)
        grad.addColorStop(1, `rgba(${tailRgb}, ${(c.alpha * 0.88).toFixed(3)})`)

        ctx.save()
        ctx.strokeStyle = grad
        ctx.lineWidth = Math.max(1.1, c.r * 0.92)
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(c.x - c.len, c.y)
        ctx.lineTo(c.x, c.y)
        ctx.stroke()

        // 发光彗星圆头
        ctx.globalAlpha = c.alpha
        ctx.fillStyle = headColor
        ctx.beginPath()
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // 3. 四角闪烁星芒（✦ 与双星 ✦✦）
      const sCount = Math.min(t.starCount, stars.length)
      for (let i = 0; i < sCount; i++) {
        const s = stars[i]
        if (!s) continue
        s.phase += s.twinkleSpeed * dt
        s.x += s.driftSpeed * dt
        if (s.x - s.r > w + 4) {
          s.x = -s.r
          s.y = 5 + Math.random() * Math.max(8, h - 10)
        }
        const twinkle = reduced ? 0.8 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase))
        const starColor = s.warm ? '#fde68a' : '#ffffff'
        drawFourPointStar(ctx, s.x, s.y, s.r, starColor, twinkle * 0.9)
        if (s.paired) {
          drawFourPointStar(ctx, s.x + s.r * 1.45, s.y + 0.5, s.r * 0.78, starColor, twinkle * 0.78)
        }
      }

      if (visible && !reduced) {
        rafId = requestAnimationFrame(paintFrame)
      }
    }

    const io = new IntersectionObserver(entries => {
      const entry = entries[0]
      visible = Boolean(entry?.isIntersecting)
      if (visible && !rafId) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(paintFrame)
      }
    })
    io.observe(canvas)

    const ro = new ResizeObserver(() => {
      if (!rafId && visible) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(paintFrame)
      }
    })
    ro.observe(canvas)

    rafId = requestAnimationFrame(paintFrame)

    return () => {
      cancelAnimationFrame(rafId)
      io.disconnect()
      ro.disconnect()
    }
  }, [active, theme.cometCount])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  )
}

/* ==================== GlassReasoningBar（星芒流光推理等级滑块卡） ==================== */

export interface GlassReasoningBarProps {
  readonly value: ReasoningEffortLevel
  readonly onValueChange: (level: ReasoningEffortLevel) => void
  /** 当前模型支持的推理档位列表；默认 ['off', 'low', 'medium', 'high', 'xhigh']。 */
  readonly options?: readonly ReasoningEffortOption[]
  /** 左上角标题文案，默认 '推理等级'。 */
  readonly title?: ReactNode
  /** 是否包裹带发光金/紫描边的暗色卡片外壳（默认 true，复刻原版卡片效果）。 */
  readonly framed?: boolean
  /** 紧凑高度模式（适合直接嵌入窄工具条）。 */
  readonly size?: 'sm' | 'md'
  readonly disabled?: boolean
  readonly className?: string
}

export function GlassReasoningBar({
  value,
  onValueChange,
  options = DEFAULT_REASONING_OPTIONS,
  title = '推理等级',
  framed = true,
  size = 'md',
  disabled = false,
  className = '',
}: GlassReasoningBarProps) {
  const { isDark } = useGlassConfig()
  const trackRef = useRef<HTMLDivElement>(null)
  const [dragRatio, setDragRatio] = useState<number | null>(null)

  const fallbackOpt: ReasoningEffortOption = options[0] ?? {
    value: 'high',
    label: 'High',
  }
  const activeIndex = Math.max(
    0,
    options.findIndex(o => o.value === value),
  )

  // 拖拽过程中实时预览对应位置的档位主题与右上角名称
  const maxIndex = Math.max(1, options.length - 1)
  const steppedRatio = options.length <= 1 ? 1 : activeIndex / maxIndex
  const visualRatio = dragRatio ?? steppedRatio
  const previewIndex = Math.round(visualRatio * maxIndex)
  const activeOption = options[previewIndex] ?? options[activeIndex] ?? fallbackOpt
  const visualTheme = TIER_THEMES[activeOption.value]

  const isCompact = size === 'sm'
  const trackHeight = isCompact ? 24 : 38
  const pad = isCompact ? 2.5 : 3
  const thumbSize = trackHeight - pad * 2

  const ratioFromClientX = (clientX: number): number => {
    const el = trackRef.current
    if (!el) return steppedRatio
    const rect = el.getBoundingClientRect()
    const usable = Math.max(1, rect.width - thumbSize - pad * 2)
    const raw = (clientX - rect.left - pad - thumbSize / 2) / usable
    return Math.min(1, Math.max(0, raw))
  }

  const commitRatio = (r: number) => {
    const idx = Math.min(options.length - 1, Math.max(0, Math.round(r * maxIndex)))
    const picked = options[idx]
    if (picked && picked.value !== value) {
      onValueChange(picked.value)
    }
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || options.length <= 1) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    e.currentTarget.focus({ preventScroll: true })
    const r = ratioFromClientX(e.clientX)
    setDragRatio(r)
    commitRatio(r)
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRatio === null || disabled) return
    const r = ratioFromClientX(e.clientX)
    setDragRatio(r)
    commitRatio(r)
  }

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRatio === null) return
    const r = ratioFromClientX(e.clientX)
    setDragRatio(null)
    commitRatio(r)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (disabled || options.length <= 1) return
    let nextIdx: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      nextIdx = Math.min(options.length - 1, activeIndex + 1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      nextIdx = Math.max(0, activeIndex - 1)
    } else if (e.key === 'Home') {
      nextIdx = 0
    } else if (e.key === 'End') {
      nextIdx = options.length - 1
    }
    if (nextIdx !== null) {
      e.preventDefault()
      const target = options[nextIdx]
      if (target) onValueChange(target.value)
    }
  }

  // 计算左端到圆钮外沿的百分比宽度：calc(ratio * (100% - thumbSize - 2*pad) + thumbSize + 2*pad)
  const travelExpr = `${visualRatio.toFixed(4)} * (100% - ${thumbSize + pad * 2}px)`
  const fillWidthCalc = `calc(${travelExpr} + ${thumbSize + pad * 2}px)`
  const thumbLeftCalc = `calc(${travelExpr} + ${pad}px)`
  const isDragging = dragRatio !== null

  const sliderTrack = (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={typeof title === 'string' ? title : 'Reasoning effort'}
      aria-valuemin={0}
      aria-valuemax={options.length - 1}
      aria-valuenow={activeIndex}
      aria-valuetext={activeOption.label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      style={{ height: `${trackHeight}px` }}
      className={`relative w-full cursor-pointer touch-none rounded-full outline-none select-none focus-visible:ring-2 focus-visible:ring-amber-400/60 ${
        disabled ? 'cursor-not-allowed opacity-45' : ''
      }`}
    >
      {/* 底层凹槽轨道 */}
      <div
        aria-hidden="true"
        className={` absolute inset-0 rounded-full border ${
          isDark
            ? 'border-white/[0.08] bg-[#0e1118]/90 shadow-[inset_0_2px_5px_rgba(0,0,0,0.65)]'
            : 'border-black/[0.08] bg-slate-900/85 shadow-[inset_0_2px_4px_rgba(0,0,0,0.35)]'
        }`}
      />

      {/* 档位隐式刻度锚点（当未填充覆盖时微弱可见，方便一眼感知档位数） */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 flex items-center justify-between"
        style={{ left: `${pad + thumbSize / 2}px`, right: `${pad + thumbSize / 2}px` }}
      >
        {options.map(opt => (
          <span key={opt.value} className="size-1.5 rounded-full bg-white/18" />
        ))}
      </div>

      {/* 渐变星芒流星填充胶囊（圆角裁剪内部流光彗星与四角星芒） */}
      <div
        aria-hidden="true"
        style={{
          width: fillWidthCalc,
          backgroundImage: visualTheme.fillGradient,
          transition: isDragging
            ? 'background-image 220ms ease'
            : 'width 320ms cubic-bezier(0.22, 1, 0.36, 1), background-image 320ms ease',
        }}
        className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.34)]"
      >
        <StarlightCometCanvas
          theme={visualTheme}
          active={!disabled && activeOption.value !== 'off'}
        />
        {/* 顶部晶莹边缘高光反射带 */}
        <div className="pointer-events-none absolute inset-x-3 top-0 h-[1.5px] rounded-full bg-gradient-to-r from-white/15 via-white/45 to-white/70" />
      </div>

      {/* 独立不裁剪的发光太阳白玉圆钮（使金色日冕光晕自然溢出轨道上下边缘，1:1 还原截图光效） */}
      <div
        aria-hidden="true"
        style={{
          width: `${thumbSize}px`,
          height: `${thumbSize}px`,
          top: `${pad}px`,
          left: thumbLeftCalc,
          boxShadow: `${visualTheme.thumbHalo}, inset 0 -1px 2px rgba(0,0,0,0.12)`,
          borderColor: visualTheme.thumbRing,
          transition: isDragging
            ? 'box-shadow 200ms ease, transform 140ms ease'
            : 'left 320ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease, transform 160ms ease',
        }}
        className={`pointer-events-none absolute z-10 rounded-full border-[2px] bg-white ${
          isDragging ? 'scale-108' : ''
        }`}
      />
    </div>
  )

  if (!framed) {
    return <div className={className}>{sliderTrack}</div>
  }

  const framedBg = isDark
    ? `${visualTheme.cardAmbient}, linear-gradient(180deg, rgba(25, 30, 40, 0.94) 0%, rgba(20, 24, 33, 0.97) 100%)`
    : `${visualTheme.cardAmbient}, linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(246, 248, 252, 0.96) 100%)`
  const framedBorder = isCompact
    ? isDark
      ? 'rgba(255, 255, 255, 0.12)'
      : 'rgba(15, 23, 42, 0.1)'
    : visualTheme.cardBorder
  const framedShadow = isCompact
    ? isDark
      ? 'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 6px 18px -6px rgba(0, 0, 0, 0.36)'
      : 'inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 6px 16px -6px rgba(15, 23, 42, 0.12)'
    : activeOption.value === 'xhigh' || activeOption.value === 'max'
      ? '0 10px 30px -8px rgba(0, 0, 0, 0.55), 0 0 24px -6px rgba(245, 184, 46, 0.22)'
      : '0 10px 28px -8px rgba(0, 0, 0, 0.5)'

  return (
    <div
      style={
        {
          borderColor: framedBorder,
          backgroundImage: framedBg,
          boxShadow: framedShadow,
        } as CSSProperties
      }
      className={`relative transition-[border-color,box-shadow] duration-300 ${
        isCompact
          ? 'rounded-[14px] border px-3.5 pt-2.5 pb-3'
          : 'rounded-[20px] border-[1.5px] px-5 pt-3.5 pb-4'
      } ${isDark ? 'text-white' : 'text-neutral-900'} ${className}`}
    >
      <div
        className={`flex items-baseline justify-between gap-3 ${isCompact ? 'mb-2' : 'mb-3'}`}
      >
        <span
          className={
            isCompact
              ? isDark
                ? 'text-[12px] font-medium text-white/70'
                : 'text-[12px] font-medium text-neutral-500'
              : isDark
                ? 'text-[15px] font-bold tracking-wide text-white/95'
                : 'text-[15px] font-bold tracking-wide text-neutral-900'
          }
        >
          {title}
        </span>
        <span
          style={{
            color: isCompact
              ? isDark
                ? 'rgba(255, 255, 255, 0.92)'
                : 'rgba(15, 23, 42, 0.88)'
              : visualTheme.labelColor,
            textShadow: isCompact || !isDark ? 'none' : visualTheme.labelShadow,
          }}
          className={
            isCompact
              ? 'text-[12px] font-semibold tracking-tight transition-colors duration-200'
              : 'text-[16px] font-extrabold tracking-tight transition-colors duration-300'
          }
        >
          <GlassTextSwap text={activeOption.label} />
        </span>
      </div>

      {sliderTrack}
    </div>
  )
}

/* ==================== GlassModelSelector（模型选择器 + 内置星芒推理等级卡） ==================== */

export interface GlassModelItem {
  readonly id: string
  readonly name: string
  readonly badge?: string
  readonly contextWindow?: string
  readonly description?: string
  readonly tags?: readonly string[]
  /**
   * 该模型支持的推理等级：
   * - 传入数组（如 `['off', 'low', 'medium', 'high', 'xhigh']`）：自动展示对应档位的星芒流光推理滑条；
   * - 传入 `false` 或不传：视为非推理模型，自动隐藏推理等级卡。
   */
  readonly reasoningEfforts?: readonly (ReasoningEffortLevel | ReasoningEffortOption)[] | false
  readonly defaultReasoningEffort?: ReasoningEffortLevel
  readonly disabled?: boolean
}

export interface GlassModelProviderGroup {
  readonly id: string
  readonly name: string
  readonly icon?: ReactNode
  readonly models: readonly GlassModelItem[]
}

export interface GlassModelSelection {
  readonly providerId: string
  readonly modelId: string
  readonly reasoningEffort?: ReasoningEffortLevel
}

export interface GlassModelSelectorProps {
  readonly groups: readonly GlassModelProviderGroup[]
  readonly value?: GlassModelSelection
  readonly defaultValue?: GlassModelSelection
  readonly onValueChange?: (selection: GlassModelSelection, model: GlassModelItem) => void
  /**
   * 是否在触发器外部下方也直接常驻展示星芒推理等级卡（默认 true）；
   * 注意：在打开的下拉菜单底部也会自动内置该星芒推理等级卡，方便一键选模型+拉推理强度。
   */
  readonly showInlineReasoningBar?: boolean
  /** 推理卡左上角标题（默认 '推理等级'）。 */
  readonly reasoningTitle?: ReactNode
  readonly searchable?: boolean
  readonly compact?: boolean
  readonly className?: string
}

function formatEffortLabel(lvl: ReasoningEffortLevel): string {
  if (lvl === 'xhigh') return 'Xhigh'
  return lvl.charAt(0).toUpperCase() + lvl.slice(1)
}

function normalizeEffortOptions(
  raw: GlassModelItem['reasoningEfforts'],
): ReasoningEffortOption[] {
  if (!raw || raw.length === 0) return []
  return raw.map(entry => {
    if (typeof entry === 'string') {
      return (
        DEFAULT_REASONING_OPTIONS.find(d => d.value === entry) ?? {
          value: entry,
          label: formatEffortLabel(entry),
        }
      )
    }
    return entry
  })
}

export function GlassModelSelector({
  groups,
  value,
  defaultValue,
  onValueChange,
  showInlineReasoningBar = true,
  reasoningTitle = '推理等级',
  searchable = true,
  compact = false,
  className = '',
}: GlassModelSelectorProps) {
  const listId = useId()
  const { isDark } = useGlassConfig()

  const firstGroup = groups[0]
  const firstModel = firstGroup?.models[0]

  const [internal, setInternal] = useState<GlassModelSelection>(() => {
    if (defaultValue) return defaultValue
    const defEfforts = normalizeEffortOptions(firstModel?.reasoningEfforts)
    return {
      providerId: firstGroup?.id ?? '',
      modelId: firstModel?.id ?? '',
      reasoningEffort:
        firstModel?.defaultReasoningEffort ?? defEfforts[defEfforts.length - 1]?.value,
    }
  })

  const current = value !== undefined ? value : internal

  const { activeGroup, activeModel } = useMemo(() => {
    for (const g of groups) {
      if (g.id === current.providerId) {
        const m = g.models.find(item => item.id === current.modelId)
        if (m) return { activeGroup: g, activeModel: m }
      }
    }
    for (const g of groups) {
      const m = g.models[0]
      if (m) return { activeGroup: g, activeModel: m }
    }
    return { activeGroup: undefined, activeModel: undefined }
  }, [current.modelId, current.providerId, groups])

  const effortOptions = useMemo(
    () => normalizeEffortOptions(activeModel?.reasoningEfforts),
    [activeModel],
  )

  const activeEffort: ReasoningEffortLevel = useMemo(() => {
    if (effortOptions.length === 0) return 'off'
    if (current.reasoningEffort && effortOptions.some(o => o.value === current.reasoningEffort)) {
      return current.reasoningEffort
    }
    if (
      activeModel?.defaultReasoningEffort &&
      effortOptions.some(o => o.value === activeModel.defaultReasoningEffort)
    ) {
      return activeModel.defaultReasoningEffort
    }
    return effortOptions[effortOptions.length - 1]?.value ?? 'xhigh'
  }, [activeModel, current.reasoningEffort, effortOptions])

  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [providerFilter, setProviderFilter] = useState<string>('all')
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [pos, setPos] = useState<{ top: number; left: number; width: number }>({
    top: -9999,
    left: -9999,
    width: 376,
  })

  const commitSelection = (next: GlassModelSelection, modelObj?: GlassModelItem) => {
    if (value === undefined) setInternal(next)
    const resolvedModel = modelObj ?? activeModel
    if (resolvedModel) onValueChange?.(next, resolvedModel)
  }

  const handlePickModel = (group: GlassModelProviderGroup, model: GlassModelItem) => {
    if (model.disabled) return
    const nextEfforts = normalizeEffortOptions(model.reasoningEfforts)
    let nextEffort: ReasoningEffortLevel | undefined
    if (nextEfforts.length > 0) {
      if (current.reasoningEffort && nextEfforts.some(e => e.value === current.reasoningEffort)) {
        nextEffort = current.reasoningEffort
      } else {
        nextEffort = model.defaultReasoningEffort ?? nextEfforts[nextEfforts.length - 1]?.value
      }
    }
    commitSelection(
      {
        providerId: group.id,
        modelId: model.id,
        reasoningEffort: nextEffort,
      },
      model,
    )
  }

  const handlePickEffort = (level: ReasoningEffortLevel) => {
    if (!activeGroup || !activeModel) return
    commitSelection(
      {
        providerId: activeGroup.id,
        modelId: activeModel.id,
        reasoningEffort: level,
      },
      activeModel,
    )
  }

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return
    const updatePos = () => {
      const tr = triggerRef.current?.getBoundingClientRect()
      if (!tr) return
      const width = Math.min(410, Math.max(348, tr.width))
      const spaceBelow = window.innerHeight - tr.bottom
      const panelH = panelRef.current?.offsetHeight ?? 430
      const top =
        spaceBelow < panelH + 16 && tr.top > panelH + 16
          ? Math.max(8, tr.top - panelH - 8)
          : tr.bottom + 8
      const left = Math.max(8, Math.min(window.innerWidth - width - 8, tr.left))
      setPos({ top, left, width })
    }
    updatePos()
    window.addEventListener('scroll', updatePos, true)
    window.addEventListener('resize', updatePos)
    return () => {
      window.removeEventListener('scroll', updatePos, true)
      window.removeEventListener('resize', updatePos)
    }
  }, [open, query, providerFilter, effortOptions.length])

  useEffect(() => {
    if (!open) return
    const id = window.setTimeout(() => searchInputRef.current?.focus(), 20)
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node | null
      if (t && !triggerRef.current?.contains(t) && !panelRef.current?.contains(t)) {
        setOpen(false)
      }
    }
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(id)
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return groups
      .filter(g => providerFilter === 'all' || g.id === providerFilter)
      .map(g => ({
        ...g,
        models: g.models.filter(m => {
          if (!q) return true
          return (
            m.name.toLowerCase().includes(q) ||
            m.id.toLowerCase().includes(q) ||
            g.name.toLowerCase().includes(q) ||
            (m.tags?.some(tag => tag.toLowerCase().includes(q)) ?? false)
          )
        }),
      }))
      .filter(g => g.models.length > 0)
  }, [groups, providerFilter, query])

  const tierTheme = TIER_THEMES[effortOptions.length > 0 ? activeEffort : 'off']

  return (
    <div className={`flex flex-col ${compact ? 'gap-2' : 'gap-3.5'} ${className}`}>
      {/* 模型选择主胶囊触发器 */}
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen(v => !v)}
        data-glass-host=""
        className={`relative inline-flex cursor-pointer items-center justify-between gap-3 rounded-2xl border text-left transition-colors ${
          compact ? 'h-8 px-3 text-xs' : 'h-11 w-full px-4 text-sm'
        } ${
          isDark
            ? 'border-white/14 bg-white/[0.06] text-white hover:bg-white/[0.1]'
            : 'border-black/10 bg-black/[0.04] text-neutral-900 hover:bg-black/[0.07]'
        }`}
      >
        <GlassLayer
          material="clear"
          tint={isDark ? 0.55 : 0.76}
          blur={12}
          pull={false}
          swell={!compact}
        />

        <span className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: tierTheme.labelColor,
              boxShadow:
                effortOptions.length > 0 && activeEffort !== 'off'
                  ? `0 0 10px ${tierTheme.labelColor}`
                  : 'none',
            }}
          />

          {activeGroup && !compact && (
            <span className="rounded-md bg-current/10 px-1.5 py-0.5 text-[11px] font-medium opacity-75">
              {activeGroup.name}
            </span>
          )}

          <span className="truncate font-semibold tracking-tight">
            <GlassTextSwap text={activeModel?.name ?? 'Select Model'} />
          </span>

          {activeModel?.contextWindow && !compact && (
            <span className="hidden rounded-full border border-current/12 px-2 py-0.5 font-mono text-[10px] opacity-60 sm:inline-block">
              {activeModel.contextWindow}
            </span>
          )}
        </span>

        <span className="flex shrink-0 items-center gap-2">
          {effortOptions.length > 0 && (
            <span
              style={{ color: tierTheme.labelColor }}
              className="rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-extrabold tracking-tight dark:bg-white/10"
            >
              {formatEffortLabel(activeEffort)}
            </span>
          )}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className={`size-3.5 opacity-60 transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>

      {/* 常驻内联星芒推理等级卡片（与截图 1:1 对齐） */}
      {showInlineReasoningBar && effortOptions.length > 0 && (
        <GlassReasoningBar
          title={reasoningTitle}
          value={activeEffort}
          options={effortOptions}
          onValueChange={handlePickEffort}
          size={compact ? 'sm' : 'md'}
        />
      )}

      {/* Portal 模型选择浮层：上方选模型，底部直接内嵌同款星芒流光「推理等级」卡片 */}
      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={panelRef}
            id={listId}
            role="listbox"
            aria-label="Model catalog"
            style={{
              position: 'fixed',
              top: `${pos.top}px`,
              left: `${pos.left}px`,
              width: `${pos.width}px`,
            }}
            className={`z-[130] flex max-h-[32rem] flex-col overflow-hidden rounded-[22px] border shadow-2xl backdrop-blur-2xl backdrop-saturate-150 animate-[glass-in_0.2s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none ${
              isDark
                ? 'border-white/[0.15] bg-[#16181f]/90 text-white shadow-black/75'
                : 'border-black/[0.10] bg-white/92 text-neutral-900 shadow-black/15'
            }`}
          >
            {searchable && (
              <div
                className={`flex flex-col gap-2 border-b p-3 ${
                  isDark ? 'border-white/[0.08]' : 'border-black/[0.07]'
                }`}
              >
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 ${
                    isDark
                      ? 'border-white/10 bg-white/[0.05]'
                      : 'border-black/[0.08] bg-black/[0.03]'
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="size-3.5 shrink-0 opacity-50"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path strokeLinecap="round" d="m21 21-4.3-4.3" />
                  </svg>
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="搜索模型或渠道…"
                    className={`w-full bg-transparent text-xs outline-none ${
                      isDark
                        ? 'text-white placeholder:text-white/40'
                        : 'text-neutral-900 placeholder:text-neutral-400'
                    }`}
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="cursor-pointer text-xs opacity-55 hover:opacity-100"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {groups.length > 1 && (
                  <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                    <button
                      type="button"
                      onClick={() => setProviderFilter('all')}
                      className={`shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        providerFilter === 'all'
                          ? isDark
                            ? 'bg-white/16 text-white'
                            : 'bg-neutral-900 text-white'
                          : isDark
                            ? 'bg-white/[0.05] text-neutral-300 hover:bg-white/10'
                            : 'bg-black/[0.04] text-neutral-600 hover:bg-black/[0.08]'
                      }`}
                    >
                      全部 ({groups.reduce((n, g) => n + g.models.length, 0)})
                    </button>
                    {groups.map(g => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setProviderFilter(g.id)}
                        className={`shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          providerFilter === g.id
                            ? isDark
                              ? 'bg-white/16 text-white'
                              : 'bg-neutral-900 text-white'
                            : isDark
                              ? 'bg-white/[0.05] text-neutral-300 hover:bg-white/10'
                              : 'bg-black/[0.04] text-neutral-600 hover:bg-black/[0.08]'
                        }`}
                      >
                        {g.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="min-h-0 flex-1 overflow-y-auto p-2">
              {filteredGroups.length === 0 ? (
                <div className="py-8 text-center text-xs opacity-55">
                  未找到匹配的模型 &ldquo;{query}&rdquo;
                </div>
              ) : (
                filteredGroups.map(group => (
                  <div key={group.id} className="mb-2 last:mb-0">
                    <div
                      className={`px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase ${
                        isDark ? 'text-white/45' : 'text-neutral-500'
                      }`}
                    >
                      {group.name}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      {group.models.map(model => {
                        const isSelected =
                          activeGroup?.id === group.id && activeModel?.id === model.id
                        return (
                          <button
                            key={`${group.id}:${model.id}`}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            disabled={model.disabled}
                            onClick={() => handlePickModel(group, model)}
                            className={`flex w-full cursor-pointer items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                              isSelected
                                ? isDark
                                  ? 'bg-white/[0.11] text-white'
                                  : 'bg-black/[0.07] text-neutral-950'
                                : isDark
                                  ? 'hover:bg-white/[0.06]'
                                  : 'hover:bg-black/[0.04]'
                            } ${model.disabled ? 'cursor-not-allowed opacity-40' : ''}`}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-xs font-semibold">{model.name}</span>
                                {model.badge && (
                                  <span
                                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                                      isDark
                                        ? 'bg-white/10 text-neutral-300'
                                        : 'bg-black/[0.06] text-neutral-600'
                                    }`}
                                  >
                                    {model.badge}
                                  </span>
                                )}
                              </div>
                              {model.description && (
                                <div
                                  className={`mt-0.5 truncate text-[11px] ${
                                    isDark ? 'text-white/55' : 'text-neutral-500'
                                  }`}
                                >
                                  {model.description}
                                </div>
                              )}
                            </div>

                            <div className="flex shrink-0 items-center gap-2 pt-0.5">
                              {model.contextWindow && (
                                <span
                                  className={`font-mono text-[10px] ${
                                    isDark ? 'text-white/50' : 'text-neutral-500'
                                  }`}
                                >
                                  {model.contextWindow}
                                </span>
                              )}
                              {isSelected && (
                                <span
                                  className={`text-xs font-bold ${
                                    isDark ? 'text-white' : 'text-neutral-900'
                                  }`}
                                >
                                  ✓
                                </span>
                              )}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* 弹层底部直接内置「推理等级」星芒流星滑块卡片 */}
            {effortOptions.length > 0 && (
              <div
                className={`border-t p-3 ${
                  isDark
                    ? 'border-white/[0.08] bg-black/25'
                    : 'border-black/[0.07] bg-black/[0.02]'
                }`}
              >
                <GlassReasoningBar
                  title={reasoningTitle}
                  value={activeEffort}
                  options={effortOptions}
                  onValueChange={handlePickEffort}
                />
              </div>
            )}
          </div>,
          document.body,
        )}
    </div>
  )
}

export default GlassModelSelector
