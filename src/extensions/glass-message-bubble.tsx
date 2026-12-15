'use client'

/**
 * GlassMessageBubble & GlassMessageNotice — 严格对齐官方 GlassCard / Apple HIG 光学克制标准的
 * 对话消息气泡与轮次状态提示组件。
 *
 * 设计准则：
 * 1. 中性通透、绝不五彩斑斓：浅色为高纯度柔白磨砂，深色为冷炭灰配合极细内高光描边；
 * 2. 支持真实 WebGL2 四角独立圆角折射（`optical`），同时提供零开销的同源 CSS 光学回退以适配长对话虚拟列表；
 * 3. 保留完整无障碍语义与 `prefers-reduced-motion` / `forced-colors` 降级。
 */
import { useMemo, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { GlassLayer, type GlassOptics } from '../liquid-glass/glass-layer'
import { useGlassConfig } from '../provider/GlassProvider'

export type GlassMessageRole = 'user' | 'assistant' | 'system'
export type GlassMessageSurface = 'glass' | 'subtle' | 'plain'
export type GlassMessageStatus = 'waiting' | 'streaming' | 'settled' | 'interrupted' | 'error'

export interface GlassMessageBubbleProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'role'> {
  /** 消息角色：`'user'` 右对齐玻璃气泡、`'assistant'` 左对齐阅读流、`'system'` 居中/通栏提示。 */
  readonly role?: GlassMessageRole
  /** 表面材质：默认 `user` 为 `'glass'`，`assistant` 为 `'plain'`，`system` 为 `'subtle'`。 */
  readonly surface?: GlassMessageSurface
  /**
   * 是否启用实时 WebGL2 光学折射层（默认在 `surface="glass"` 时开启）。
   * 在超长虚拟滚动列表中可设为 `false`，回退至同源 CSS 磨砂光学令牌以确保 60fps。
   */
  readonly optical?: boolean
  /** 消息生命周期状态，用于标注生成中或已中断状态。 */
  readonly status?: GlassMessageStatus
  /** 中断态文案（默认 `'已停止生成'`）。 */
  readonly interruptedLabel?: ReactNode
  /** 气泡顶部附件区（如图片缩略图、文件卡片）。 */
  readonly attachments?: ReactNode
  /** 可选头部元信息（如角色名、模型标识）。 */
  readonly header?: ReactNode
  /** 可选正文底部附属内容（位于气泡内）。 */
  readonly footer?: ReactNode
  /** 气泡外下方的操作栏插槽（如复制、点赞/点踩、时间戳）。 */
  readonly actions?: ReactNode
  /** 操作栏显示策略：`'always'` 常显，`'hover'` 悬浮或聚焦时平滑显现。 */
  readonly actionsVisibility?: 'always' | 'hover'
  /** 可选时间标签（若已放在 `actions` 中可不传）。 */
  readonly timestamp?: ReactNode
  /** 清晰玻璃层遮盖度（0–1），传给 `GlassLayer` 与 CSS 回退。 */
  readonly tint?: number
  /** 清晰玻璃层磨砂模糊像素（默认 6）。 */
  readonly blur?: number
  /** 透传给底层 `GlassLayer` 的精细光学覆写。 */
  readonly optics?: GlassOptics
  /** 作用在消息正文气泡容器本身的额外类名。 */
  readonly bubbleClassName?: string
  readonly children?: ReactNode
}

/**
 * 与官方 GlassCard / GlassAccordion 同源的克制气泡光学参数：
 * 径向边缘微折射、无色散、无光标扫光、无外溢 WebGL 阴影，仅保留极细明暗描边。
 */
const BUBBLE_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0.08,
  borderWidth: 0.65,
  outlineColor: '#000000',
  outlineAlpha: 0,
  outlineWidth: 0.1,
  frostMix: 0.94,
  frostEdge: 1.08,
  saturation: 1.4,
  refraction: 0.85,
  bendDepth: 0.62,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
}

const BUBBLE_DARK = {
  tintColor: '#26272c',
  tint: 0.66,
  borderColor: '#ffffff',
  borderAlpha: 0.28,
  outlineColor: '#000000',
  outlineAlpha: 0.18,
}

const LIGHT_TINT = 0.82
const DEFAULT_BLUR = 6

const BUBBLE_SHADOW_LIGHT =
  '0 4px 16px rgba(0, 0, 0, 0.055), 0 1px 2px rgba(0, 0, 0, 0.04)'
const BUBBLE_SHADOW_DARK =
  '0 6px 20px rgba(0, 0, 0, 0.26), inset 0 1px 0 rgba(255, 255, 255, 0.08)'

export function GlassMessageBubble({
  role = 'assistant',
  surface,
  optical,
  status = 'settled',
  interruptedLabel = '已停止生成',
  attachments,
  header,
  footer,
  actions,
  actionsVisibility = 'always',
  timestamp,
  tint,
  blur = DEFAULT_BLUR,
  optics,
  bubbleClassName = '',
  className = '',
  style,
  children,
  ...rest
}: GlassMessageBubbleProps) {
  const { isDark } = useGlassConfig()
  const resolvedSurface: GlassMessageSurface =
    surface ?? (role === 'user' ? 'glass' : role === 'system' ? 'subtle' : 'plain')
  const useWebGL = (optical ?? resolvedSurface === 'glass') && resolvedSurface === 'glass'

  const mergedOptics = useMemo<GlassOptics>(
    () => ({
      ...BUBBLE_OPTICS,
      tintColor: isDark ? BUBBLE_DARK.tintColor : '#ffffff',
      borderColor: isDark ? BUBBLE_DARK.borderColor : BUBBLE_OPTICS.borderColor,
      borderAlpha: isDark ? BUBBLE_DARK.borderAlpha : BUBBLE_OPTICS.borderAlpha,
      outlineColor: isDark ? BUBBLE_DARK.outlineColor : BUBBLE_OPTICS.outlineColor,
      outlineAlpha: isDark ? BUBBLE_DARK.outlineAlpha : BUBBLE_OPTICS.outlineAlpha,
      ...optics,
      dark: {
        tintColor: BUBBLE_DARK.tintColor,
        tint: tint ?? BUBBLE_DARK.tint,
        borderColor: optics?.borderColor ?? BUBBLE_DARK.borderColor,
        borderAlpha: optics?.borderAlpha ?? BUBBLE_DARK.borderAlpha,
        outlineColor: optics?.outlineColor ?? BUBBLE_DARK.outlineColor,
        outlineAlpha: optics?.outlineAlpha ?? BUBBLE_DARK.outlineAlpha,
        ...optics?.dark,
      },
    }),
    [isDark, optics, tint],
  )

  const hasCustomRadius = /(^|\s)!?rounded-/.test(bubbleClassName)
  const defaultRadius =
    role === 'user'
      ? 'rounded-[18px] rounded-br-[6px]'
      : role === 'system'
        ? 'rounded-2xl'
        : 'rounded-[18px]'

  const surfaceClasses =
    resolvedSurface === 'plain'
      ? 'text-neutral-900 dark:text-neutral-100'
      : resolvedSurface === 'subtle'
        ? 'border border-black/[0.08] bg-black/[0.03] text-neutral-900 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-neutral-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]'
        : 'border border-black/[0.09] bg-white/(--glass-bubble-tint) text-neutral-900 backdrop-blur-(--glass-bubble-blur) backdrop-saturate-150 dark:border-white/[0.22] dark:bg-[#26272c]/(--glass-bubble-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900'

  const paddingClasses =
    resolvedSurface === 'plain' ? '' : role === 'user' ? 'px-3.5 py-2.5' : 'px-4 py-3'

  const bubbleVars =
    resolvedSurface === 'glass'
      ? ({
          '--glass-bubble-tint': `${Math.min(1, Math.max(0, tint ?? LIGHT_TINT)) * 100}%`,
          '--glass-bubble-tint-dark': `${Math.min(1, Math.max(0, tint ?? BUBBLE_DARK.tint)) * 100}%`,
          '--glass-bubble-blur': `${Math.max(0, blur)}px`,
        } as CSSProperties)
      : undefined

  const alignWrapper =
    role === 'user'
      ? 'items-end ml-auto max-w-[min(100%,47.5rem)] w-fit'
      : role === 'system'
        ? 'items-stretch w-full'
        : 'items-start w-full'

  const actionsClass =
    actionsVisibility === 'hover'
      ? 'opacity-0 pointer-events-none transition-opacity duration-150 ease-out group-hover/msg:opacity-100 group-hover/msg:pointer-events-auto group-focus-within/msg:opacity-100 group-focus-within/msg:pointer-events-auto motion-reduce:transition-none'
      : ''

  return (
    <div
      data-glass-message-role={role}
      data-glass-message-status={status}
      className={`group/msg flex min-w-0 flex-col gap-1.5 ${alignWrapper} ${className}`}
      style={style}
      {...rest}
    >
      {header && (
        <div
          className={`flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400 ${
            role === 'user' ? 'justify-end' : 'justify-start'
          }`}
        >
          {header}
        </div>
      )}

      <div
        data-glass-host={useWebGL ? '' : undefined}
        data-glass-message-surface={resolvedSurface}
        style={bubbleVars}
        className={`relative flex min-w-0 flex-col gap-2 text-left text-[14.5px] leading-[1.68] break-words ${
          role === 'user' ? 'w-fit max-w-full' : 'w-full'
        } ${hasCustomRadius ? '' : defaultRadius} ${paddingClasses} ${surfaceClasses} ${bubbleClassName}`}
      >
        {useWebGL && (
          <>
            <GlassLayer
              material="clear"
              tint={tint ?? (isDark ? BUBBLE_DARK.tint : LIGHT_TINT)}
              blur={blur}
              swell={false}
              pull={false}
              optics={mergedOptics}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[inherit]"
              style={{
                zIndex: -2,
                boxShadow: isDark ? BUBBLE_SHADOW_DARK : BUBBLE_SHADOW_LIGHT,
              }}
            />
          </>
        )}

        {attachments && <div className="flex flex-wrap gap-2">{attachments}</div>}

        <div className="min-w-0 max-w-full select-text">{children}</div>

        {status === 'interrupted' && interruptedLabel && (
          <span className="inline-flex w-fit items-center rounded-md bg-black/[0.06] px-1.5 py-0.5 text-[11px] font-medium text-neutral-500 dark:bg-white/[0.08] dark:text-neutral-400">
            {interruptedLabel}
          </span>
        )}

        {footer && <div className="mt-1">{footer}</div>}
      </div>

      {(actions || timestamp) && (
        <div
          className={`flex min-h-7 items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 ${
            role === 'user' ? 'justify-end' : 'justify-start'
          } ${actionsClass}`}
        >
          {actions}
          {timestamp && (
            <span className="font-mono text-[11px] tabular-nums opacity-75">{timestamp}</span>
          )}
        </div>
      )}
    </div>
  )
}

export type GlassMessageNoticeSeverity = 'info' | 'warning' | 'error'

export interface GlassMessageNoticeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  readonly severity?: GlassMessageNoticeSeverity
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly code?: ReactNode
  readonly action?: ReactNode
  readonly className?: string
}

const NOTICE_DOT: Record<GlassMessageNoticeSeverity, string> = {
  info: 'bg-neutral-500 dark:bg-neutral-400',
  warning: 'bg-[#ff9500] dark:bg-[#ff9f0a]',
  error: 'bg-[#ff383c] dark:bg-[#ff453a]',
}

const NOTICE_BORDER: Record<GlassMessageNoticeSeverity, string> = {
  info: 'border-black/[0.09] dark:border-white/[0.12]',
  warning: 'border-[#ff9500]/30 dark:border-[#ff9f0a]/30',
  error: 'border-[#ff383c]/30 dark:border-[#ff453a]/30',
}

/**
 * 轮次级状态提示条（运行失败、截断警告、系统通知）：
 * 采用克制的中性磨砂表面与 7px 苹果语义圆点，不喧宾夺主地融入对话流。
 */
export function GlassMessageNotice({
  severity = 'info',
  title,
  description,
  code,
  action,
  className = '',
  ...rest
}: GlassMessageNoticeProps) {
  return (
    <div
      role={severity === 'error' ? 'alert' : 'status'}
      data-glass-notice-severity={severity}
      className={`flex w-full min-w-0 items-start gap-2.5 rounded-xl border bg-white/74 px-3 py-2 text-[13px] text-neutral-900 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:bg-[#1e1f24]/72 dark:text-neutral-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] ${NOTICE_BORDER[severity]} ${className}`}
      {...rest}
    >
      <span
        aria-hidden
        className={`mt-1.5 size-2 shrink-0 rounded-full ${NOTICE_DOT[severity]}`}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 select-text">
        <strong className="text-[13px] font-medium leading-snug">{title}</strong>
        {description && (
          <span className="min-w-0 break-words text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
            {description}
          </span>
        )}
      </div>
      {code && (
        <code className="shrink-0 rounded-md bg-black/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-neutral-600 select-text dark:bg-white/[0.08] dark:text-neutral-300">
          {code}
        </code>
      )}
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export default GlassMessageBubble
