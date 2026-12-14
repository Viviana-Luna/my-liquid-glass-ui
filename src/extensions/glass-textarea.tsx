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

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium opacity-80">
          {label}
        </label>
      )}

      <GlassCard
        blur={16}
        tint={isDark ? 0.62 : 0.82}
        className={`rounded-2xl border transition-shadow ${
          error
            ? 'border-rose-500/60 ring-2 ring-rose-500/20'
            : focused
              ? 'border-[#3291FF]/60 ring-2 ring-[#3291FF]/25'
              : isDark
                ? 'border-white/12'
                : 'border-black/10'
        } ${disabled ? 'opacity-50' : ''}`}
      >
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
          className="w-full resize-none bg-transparent px-4 pt-3 pb-2 text-sm leading-relaxed text-inherit outline-none placeholder:opacity-40"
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
      </GlassCard>

      {error ? (
        <span className="text-xs font-medium text-rose-500">{error}</span>
      ) : (
        description && <span className="text-xs opacity-55">{description}</span>
      )}
    </div>
  )
}

export default GlassTextarea
