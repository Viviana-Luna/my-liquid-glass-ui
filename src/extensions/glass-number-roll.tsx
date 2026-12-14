'use client'

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { useGlassTempo } from '../liquid-glass/glass-layer'

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const

type RollToken =
  | { readonly key: string; readonly kind: 'digit'; readonly digit: number; readonly order: number }
  | { readonly key: string; readonly kind: 'symbol'; readonly char: string }
  | { readonly key: string; readonly kind: 'word'; readonly word: string }

/**
 * 将数字、时间或带单位字符串（如 "8.4"、"2,480"、"23:21"、"2026-12-11"、"9:30 AM"）
 * 按位权对齐切分为稳定的列 key：
 * - 时间/日期分隔符（: / - 空格）分段后，每段内部按右对齐位权编号，保证 "8.4" -> "52.6" -> "2,480"
 *   或 "23:21" -> "07:30" 时个位对个位、十位对十位平滑滚动，不会出现小数点与数字错位闪烁。
 */
function tokenizeRollValue(raw: string): RollToken[] {
  const tokens: RollToken[] = []
  // 先按保留分隔符拆成片段（如 ':', '-', '/', '.', ' '）
  const parts = raw.split(/([:\-/.\s]+)/)
  let segIndex = 0
  let globalOrder = 0

  for (const part of parts) {
    if (!part) continue
    if (/^[:\-/.\s]+$/.test(part)) {
      Array.from(part).forEach((ch, idx) => {
        tokens.push({
          key: `sep-${segIndex}-${idx}-${ch}`,
          kind: 'symbol',
          char: ch === ' ' ? '\u00A0' : ch,
        })
      })
      segIndex++
      continue
    }

    // 纯数字与千分位逗号组（例如 "2,480" 或 "52" 或 "23"）
    if (/^[\d,]+$/.test(part)) {
      const chars = Array.from(part)
      // 计算每个字符距离右侧末尾的位权编号，保证位数增减时低位锚定不跳变
      const len = chars.length
      chars.forEach((ch, i) => {
        const placeFromRight = len - 1 - i
        if (ch === ',') {
          tokens.push({
            key: `seg-${segIndex}-comma-${placeFromRight}`,
            kind: 'symbol',
            char: ',',
          })
        } else {
          tokens.push({
            key: `seg-${segIndex}-d-${placeFromRight}`,
            kind: 'digit',
            digit: Number(ch),
            order: globalOrder++,
          })
        }
      })
      segIndex++
      continue
    }

    // 英文/中文词块（例如 "AM" / "PM" / "Fri"）走交叉模糊切换
    tokens.push({
      key: `seg-${segIndex}-word`,
      kind: 'word',
      word: part,
    })
    segIndex++
  }

  return tokens
}

export interface GlassNumberRollProps {
  /** 要展示的数值或时间文本（如 52.6、"2,480"、"23:21"、"09:30 AM"）。 */
  readonly value: string | number
  /** 前缀插槽（如货币符号、图标）。 */
  readonly prefix?: ReactNode
  /** 后缀插槽（如单位 "km"、"%"、"ms"）。 */
  readonly suffix?: ReactNode
  /** 单列滚动时长（毫秒），默认跟随 GlassProvider tempo（default: 460ms, quick: 280ms）。 */
  readonly duration?: number
  /** 相邻数字列之间的级联延迟（毫秒，默认 22ms）。 */
  readonly stagger?: number
  readonly className?: string
  readonly style?: CSSProperties
}

function DigitWheel({
  digit,
  duration,
  delay,
}: {
  readonly digit: number
  readonly duration: number
  readonly delay: number
}) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1.08em] overflow-hidden align-bottom tabular-nums select-none"
      style={{
        lineHeight: '1.08em',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
        maskImage:
          'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
      }}
    >
      {/* 隐形占位字符：锁定单列等宽数字宽度 */}
      <span className="invisible block h-[1.08em]">8</span>
      <span
        className="absolute inset-x-0 top-0 flex flex-col will-change-transform motion-reduce:transition-none"
        style={{
          transform: `translate3d(0, ${-digit * 10}%, 0)`,
          transitionProperty: mounted ? 'transform' : 'none',
          transitionDuration: `${duration}ms`,
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          transitionDelay: `${delay}ms`,
        }}
      >
        {DIGITS.map(d => (
          <span key={d} className="block h-[1.08em] text-center leading-[1.08em]">
            {d}
          </span>
        ))}
      </span>
    </span>
  )
}

/**
 * 双向模糊升降文本切换器（GlassTextSwap）：
 * 当文案变化（例如 "AM" -> "PM"、"Distance this day" -> "Distance this week"、"Monday" -> "Friday"）时，
 * 旧词向上轻微模糊淡出，新词从下方解模糊浮现，同时平滑过渡容器宽度，彻底消除生硬闪切。
 */
export interface GlassTextSwapProps {
  readonly text: string
  readonly duration?: number
  readonly className?: string
}

export function GlassTextSwap({ text, duration, className = '' }: GlassTextSwapProps) {
  const tempo = useGlassTempo()
  const dur = duration ?? (tempo === 'quick' ? 260 : 400)
  const [state, setState] = useState<{ current: string; prev: string | null; rev: number }>({
    current: text,
    prev: null,
    rev: 0,
  })
  const currentRef = useRef<HTMLSpanElement>(null)
  const [width, setWidth] = useState<number | undefined>(undefined)

  if (text !== state.current) {
    setState({
      current: text,
      prev: state.current,
      rev: state.rev + 1,
    })
  }

  useLayoutEffect(() => {
    if (!currentRef.current) return
    const nextW = currentRef.current.offsetWidth
    if (nextW > 0) setWidth(nextW)
  }, [state.current])

  useEffect(() => {
    if (state.prev === null) return
    const timer = window.setTimeout(() => {
      setState(s => ({ ...s, prev: null }))
    }, dur + 40)
    return () => window.clearTimeout(timer)
  }, [dur, state.prev, state.rev])

  return (
    <span
      className={`relative inline-grid items-center overflow-hidden align-bottom transition-[width] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${className}`}
      style={
        {
          width: width ? `${width}px` : undefined,
          transitionDuration: `${dur}ms`,
          '--mlg-roll-dur': `${dur}ms`,
        } as CSSProperties
      }
    >
      {state.prev !== null && (
        <span
          key={`out-${state.rev}`}
          aria-hidden="true"
          className="mlg-text-swap-out pointer-events-none col-start-1 row-start-1 w-max whitespace-nowrap"
        >
          {state.prev}
        </span>
      )}
      <span
        key={`in-${state.rev}`}
        ref={currentRef}
        className={`${state.rev > 0 ? 'mlg-text-swap-in' : ''} col-start-1 row-start-1 w-max whitespace-nowrap`}
      >
        {state.current}
      </span>
    </span>
  )
}

/**
 * 液态滚轮数字与时间显示器（GlassNumberRoll）：
 * 复刻官网级 Odometer 0-9 数字鼓轮滚动与位权对齐动画，专用于时间切换、指标跳变、倒计时与金额翻牌。
 */
export function GlassNumberRoll({
  value,
  prefix,
  suffix,
  duration,
  stagger = 22,
  className = '',
  style,
}: GlassNumberRollProps) {
  const tempo = useGlassTempo()
  const dur = duration ?? (tempo === 'quick' ? 280 : 460)
  const text = String(value)
  const tokens = useMemo(() => tokenizeRollValue(text), [text])

  return (
    <span
      className={`inline-flex items-baseline tabular-nums ${className}`}
      style={style}
      aria-label={text}
    >
      {prefix && <span className="mr-1 inline-flex items-center">{prefix}</span>}
      <span className="inline-flex items-baseline">
        {tokens.map(token => {
          if (token.kind === 'digit') {
            return (
              <DigitWheel
                key={token.key}
                digit={token.digit}
                duration={dur}
                delay={Math.min(token.order * stagger, 140)}
              />
            )
          }
          if (token.kind === 'word') {
            return <GlassTextSwap key={token.key} text={token.word} duration={dur} />
          }
          return (
            <span
              key={token.key}
              aria-hidden="true"
              className="inline-block h-[1.08em] leading-[1.08em] select-none"
            >
              {token.char}
            </span>
          )
        })}
      </span>
      {suffix && <span className="ml-1 inline-flex items-baseline">{suffix}</span>}
      <span className="sr-only">{text}</span>
    </span>
  )
}

export default GlassNumberRoll
