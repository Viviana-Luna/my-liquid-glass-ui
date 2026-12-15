'use client'

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react'
import { GlassCard } from '../liquid-glass/glass-card'
import { useGlassConfig } from '../provider/GlassProvider'
import { GlassNumberRoll } from './glass-number-roll'

export interface GlassTextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
  /** 表面材质：默认 `'flat'` 为干净输入域；放在画布上方独立浮框时可传 `'glass'`。 */
  readonly surface?: 'flat' | 'glass'
  readonly value?: string
  readonly defaultValue?: string
  readonly onValueChange?: (value: string) => void
  readonly label?: ReactNode
  readonly description?: ReactNode
  readonly error?: ReactNode
  /** 是否随输入内容自动撑高，默认 true。 */
  readonly autoResize?: boolean
  /** 底部工具栏插槽（例如放入 AI 模型选择器、附件按钮、发送按钮）。 */
  readonly footer?: ReactNode
  /** 是否显示字数统计，设置 maxLength 时默认显示。 */
  readonly showCount?: boolean
}

export function GlassTextarea({
  surface = 'flat',
  value,
  defaultValue = '',
  onValueChange,
  label,
  description,
  error,
  autoResize = true,
  footer,
  showCount,
  maxLength,
  rows = 3,
  disabled,
  className = '',
  ...rest
}: GlassTextareaProps) {
  const id = useId()
  const { isDark } = useGlassConfig()
  const ref = useRef<HTMLTextAreaElement>(null)
  const [internal, setInternal] = useState(defaultValue)
  const [focused, setFocused] = useState(false)

  const current = value !== undefined ? value : internal
  const displayCount = showCount ?? maxLength !== undefined

  useEffect(() => {
    if (!autoResize || !ref.current) return
    const el = ref.current
    el.style.height = 'auto'
    el.style.height = `${Math.min(Math.max(el.scrollHeight, rows * 22 + 16), 280)}px`
  }, [autoResize, current, rows])

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const next = e.target.value
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  const borderCls = error
    ? 'border-rose-500/60 ring-[3px] ring-rose-500/18'
    : focused
      ? 'border-[#007AFF]/65 ring-[3px] ring-[#007AFF]/15 dark:border-[#409CFF]/70 dark:ring-[#409CFF]/20'
      : isDark
        ? 'border-white/[0.10] hover:border-white/[0.18]'
        : 'border-black/[0.09] hover:border-black/[0.16]'

  const innerContent = (
    <>
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        value={current}
        maxLength={maxLength}
        disabled={disabled}
        onChange={handleChange}
        onFocus={e => {
          setFocused(true)
          rest.onFocus?.(e)
        }}
        onBlur={e => {
          setFocused(false)
          rest.onBlur?.(e)
        }}
        className="w-full resize-none bg-transparent px-3 py-2 text-[13px] leading-relaxed text-inherit outline-none placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
        {...rest}
      />

      {(footer || displayCount) && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-t px-3 py-2 ${
            isDark ? 'border-white/[0.07]' : 'border-black/[0.06]'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">{footer}</div>
          {displayCount && (
            <div className="ml-auto font-mono text-[11px] opacity-55">
              <GlassNumberRoll value={current.length} />
              {maxLength !== undefined ? ` / ${maxLength}` : ' chars'}
            </div>
          )}
        </div>
      )}
    </>
  )

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-[12px] font-medium text-neutral-600 dark:text-neutral-300"
        >
          {label}
        </label>
      )}

      {surface === 'glass' ? (
        <GlassCard
          blur={16}
          tint={isDark ? 0.62 : 0.82}
          className={`rounded-2xl border transition-shadow ${borderCls} ${disabled ? 'opacity-50' : ''}`}
        >
          {innerContent}
        </GlassCard>
      ) : (
        <div
          className={`overflow-hidden rounded-[10px] border transition-[border-color,background-color,box-shadow] ${
            isDark
              ? focused
                ? 'bg-white/[0.09] text-neutral-100 shadow-[inset_0_1px_2px_rgba(0,0,0,0.20)]'
                : 'bg-white/[0.06] text-neutral-100 shadow-[inset_0_1px_2px_rgba(0,0,0,0.20)]'
              : focused
                ? 'bg-white/95 text-neutral-900 shadow-[inset_0_1px_2px_rgba(15,23,42,0.035)]'
                : 'bg-white/75 text-neutral-900 shadow-[inset_0_1px_2px_rgba(15,23,42,0.035)]'
          } ${borderCls} ${disabled ? 'opacity-45' : ''}`}
        >
          {innerContent}
        </div>
      )}

      {error ? (
        <span className="text-xs font-medium text-rose-500">{error}</span>
      ) : (
        description && <span className="text-xs opacity-55">{description}</span>
      )}
    </div>
  )
}

export default GlassTextarea
