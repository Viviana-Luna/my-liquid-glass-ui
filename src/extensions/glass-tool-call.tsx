'use client'

/**
 * GlassToolCall & GlassThinkingBlock — 严格对齐官方 GlassAccordion / GlassCard 光学规范的
 * AI 工具调用折叠卡片与思考过程披露组件。
 *
 * 设计准则：
 * 1. 单层玻璃容器、零套娃框：仅最外层拥有圆角与极细明暗描边，内部信息条、参数表、命令与输出区
 *    全部平铺在容器内，仅以 1px 水平细线自然分区，彻底杜绝“大圈套小圈”；
 * 2. 静息折叠态极简通透，悬停轻亮，展开 / 运行中 / 报错时浮现中性磨砂玻璃与顶部微高光；
 * 3. 基于原生 `<details>`/`<summary>` 构建，兼容键盘、页内查找与按需挂载，
 *    支持可选 `optical` WebGL2 折射并在开合时自动派发 `glass-measure` 同步尺寸。
 */
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type DetailsHTMLAttributes,
  type ReactNode,
} from 'react'
import { GlassLayer, type GlassOptics } from '../liquid-glass/glass-layer'
import { useGlassConfig } from '../provider/GlassProvider'

export type GlassToolCallStatus = 'idle' | 'running' | 'success' | 'error' | 'interrupted'
export type GlassToolCallBadgeTone = 'neutral' | 'positive' | 'negative' | 'warning'

export interface GlassToolCallBadge {
  readonly text: ReactNode
  readonly tone?: GlassToolCallBadgeTone
}

export interface GlassToolCallProps
  extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, 'title' | 'open' | 'onToggle'> {
  /** 工具名称或动作标题（如 `"编辑文件"`、`"终端"`、`"搜索"`）。 */
  readonly title: ReactNode
  /** 单行摘要（如文件路径、搜索词、命令预览）。 */
  readonly summary?: ReactNode
  /** 悬停摘要行时的原生提示文本。 */
  readonly summaryTitle?: string
  /** 当前执行状态。 */
  readonly status?: GlassToolCallStatus
  /** 自定义前置图标；留空时按 `status` 呈现克制单色矢量状态图标。 */
  readonly icon?: ReactNode
  /** 摘要行右侧的状态/统计胶囊（如 `+24` / `-8`、`exit 127`）。 */
  readonly badges?: readonly GlassToolCallBadge[]
  /** 位于折叠箭头前的常驻尾部内容。 */
  readonly trailing?: ReactNode
  /** 仅在展开态内联显示在标题行右侧的轻操作（如「复制」「原始 JSON」），水平并排避免多占一行。 */
  readonly headerAction?: ReactNode
  /**
   * 展开时是否自动隐藏标题行里的单行摘要（默认 `true`），
   * 避免与下方展开的完整命令、搜索词或路径内容重复；通用工具若摘要即动作名可设为 `false`。
   */
  readonly hideSummaryWhenOpen?: boolean
  /** 受控展开态。 */
  readonly open?: boolean
  /** 非受控初始展开态，默认 `false`。 */
  readonly defaultOpen?: boolean
  /** 展开态变化回调。 */
  readonly onOpenChange?: (open: boolean) => void
  /** 是否在折叠时保持主体挂载，默认 `false`（按需渲染，保障长对话列表性能）。 */
  readonly keepMounted?: boolean
  /** 是否开启 WebGL2 `GlassLayer` 光学折射层（默认 `false`，长列表推荐保持 `false`）。 */
  readonly optical?: boolean
  /** 覆盖默认玻璃光学参数（仅 `optical={true}` 生效）。 */
  readonly optics?: GlassOptics
  /** 摘要行自定义类名。 */
  readonly summaryClassName?: string
  /** 展开内容区自定义类名。 */
  readonly contentClassName?: string
  readonly children?: ReactNode
}

/** 与官方 GlassAccordion tiles 同源的克制面板光学参数。 */
const TILE_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0.08,
  borderWidth: 0.45,
  frostMix: 0.9,
  frostEdge: 1.12,
  saturation: 1.45,
  refraction: 0.9,
  bendDepth: 0.65,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
}

const TILE_DARK = {
  tintColor: '#1f2025',
  tint: 0.64,
  borderColor: '#ffffff',
  borderAlpha: 0.28,
}

const BADGE_TONE_CLASS: Record<GlassToolCallBadgeTone, string> = {
  neutral: 'bg-black/[0.06] text-neutral-600 dark:bg-white/[0.08] dark:text-neutral-300',
  positive: 'bg-[#28cd41]/[0.12] text-[#1c8a31] dark:bg-[#30d158]/[0.14] dark:text-[#4ade80]',
  negative: 'bg-[#ff383c]/[0.12] text-[#d9262a] dark:bg-[#ff453a]/[0.15] dark:text-[#ff6961]',
  warning: 'bg-[#ff9500]/[0.12] text-[#b86200] dark:bg-[#ff9f0a]/[0.15] dark:text-[#ffb340]',
}

function DefaultToolStatusIcon({ status }: { readonly status: GlassToolCallStatus }) {
  if (status === 'running') {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="size-3.5 text-neutral-600 dark:text-neutral-300"
        aria-hidden
      >
        <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.75" />
        <path
          d="M8 2.5A5.5 5.5 0 0 1 13.5 8"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          data-glass-spin=""
          style={{ transformOrigin: '8px 8px' }}
        />
      </svg>
    )
  }
  if (status === 'error' || status === 'interrupted') {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-3.5 text-[#ff383c] dark:text-[#ff453a]"
        aria-hidden
      >
        <circle cx="8" cy="8" r="6" />
        <path d="M8 5.2v3.3M8 10.9h.01" />
      </svg>
    )
  }
  if (status === 'success') {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-3.5 text-neutral-500 dark:text-neutral-400"
        aria-hidden
      >
        <path d="M3.5 8.5 6.5 11.5 12.5 5" />
      </svg>
    )
  }
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5 text-neutral-500 dark:text-neutral-400"
      aria-hidden
    >
      <path d="M10.8 2.7a3.2 3.2 0 0 0-3.9 4.2L3.2 10.6a1.3 1.3 0 0 0 1.8 1.8l3.7-3.7a3.2 3.2 0 0 0 4.2-3.9l-1.9 1.9-1.8-1.8 1.6-2.2Z" />
    </svg>
  )
}

function ChevronIcon({ open }: { readonly open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`size-3.5 shrink-0 opacity-45 transition-[transform,opacity] duration-150 ease-out group-hover/tool:opacity-85 motion-reduce:transition-none ${
        open ? 'rotate-90 opacity-75' : ''
      }`}
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  )
}

export function GlassToolCall({
  title,
  summary,
  summaryTitle,
  status = 'idle',
  icon,
  badges,
  trailing,
  headerAction,
  hideSummaryWhenOpen = true,
  open,
  defaultOpen = false,
  onOpenChange,
  keepMounted = false,
  optical = false,
  optics,
  summaryClassName = '',
  contentClassName = '',
  className = '',
  children,
  ...rest
}: GlassToolCallProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const { isDark } = useGlassConfig()
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : internalOpen

  const isRunning = status === 'running'
  const isError = status === 'error' || status === 'interrupted'
  const elevated = isOpen || isRunning || isError
  const hasSummary =
    summary !== undefined &&
    summary !== null &&
    summary !== '' &&
    !(isOpen && hideSummaryWhenOpen)

  const mergedOptics = useMemo<GlassOptics>(
    () => ({
      ...TILE_OPTICS,
      tintColor: isDark ? TILE_DARK.tintColor : '#ffffff',
      borderColor: isDark ? TILE_DARK.borderColor : TILE_OPTICS.borderColor,
      borderAlpha: isDark ? TILE_DARK.borderAlpha : TILE_OPTICS.borderAlpha,
      ...optics,
      dark: {
        ...TILE_DARK,
        ...(optics?.borderColor ? { borderColor: optics.borderColor } : null),
        ...(optics?.borderAlpha !== undefined ? { borderAlpha: optics.borderAlpha } : null),
        ...optics?.dark,
      },
    }),
    [isDark, optics],
  )

  useEffect(() => {
    const el = detailsRef.current
    if (!el || !optical) return
    el.dispatchEvent(new CustomEvent('glass-measure'))
  }, [isOpen, optical])

  const setOpenState = (next: boolean) => {
    if (!isControlled) setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <details
      ref={detailsRef}
      open={isOpen}
      data-glass-host={optical && elevated ? '' : undefined}
      data-glass-tool-call=""
      data-state={status}
      data-error={isError ? 'true' : undefined}
      onToggle={event => {
        const next = event.currentTarget.open
        if (next !== isOpen) setOpenState(next)
      }}
      className={`group/tool relative flex w-full min-w-0 flex-col overflow-hidden rounded-[12px] border transition-[background-color,border-color,box-shadow] duration-150 ease-out motion-reduce:transition-none ${
        elevated
          ? isError
            ? 'border-[#ff383c]/28 bg-white/76 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-[10px] backdrop-saturate-150 dark:border-[#ff453a]/32 dark:bg-[#1f2025]/72 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]'
            : 'border-black/[0.09] bg-white/74 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-[10px] backdrop-saturate-150 dark:border-white/[0.14] dark:bg-[#1f2025]/68 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
          : 'border-transparent bg-transparent hover:bg-black/[0.035] dark:hover:bg-white/[0.05]'
      } text-neutral-700 dark:text-neutral-300 ${className}`}
      {...rest}
    >
      {optical && elevated && (
        <GlassLayer
          material="clear"
          tint={0.64}
          blur={10}
          swell={false}
          pull={false}
          optics={mergedOptics}
        />
      )}

      <summary
        title={summaryTitle}
        onClick={event => {
          event.preventDefault()
          setOpenState(!isOpen)
        }}
        className={`flex min-h-[34px] w-full min-w-0 cursor-pointer items-center gap-2 px-3 py-1.5 text-[13px] leading-snug outline-none select-none list-none [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] ${summaryClassName}`}
      >
        <span
          aria-hidden
          className="flex size-4 shrink-0 items-center justify-center text-neutral-500 dark:text-neutral-400"
        >
          {icon ?? <DefaultToolStatusIcon status={status} />}
        </span>

        <span className="shrink-0 font-medium text-neutral-800 dark:text-neutral-200">{title}</span>

        {hasSummary ? (
          <>
            <span
              aria-hidden
              className="size-[2.5px] shrink-0 rounded-full bg-neutral-400/75 dark:bg-neutral-500/75"
            />
            <span
              className={`min-w-0 flex-1 truncate text-neutral-500 dark:text-neutral-400 ${
                isError
                  ? 'text-[#d9262a] dark:text-[#ff6961]'
                  : isRunning
                    ? 'mlg-text-sweep'
                    : ''
              }`}
            >
              {summary}
            </span>
          </>
        ) : (
          <span className="flex-1" />
        )}

        {badges && badges.length > 0 && (
          <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] leading-none tabular-nums">
            {badges.map((badge, index) => (
              <span
                key={index}
                className={`rounded-[5px] px-1.5 py-[3px] font-medium whitespace-nowrap ${
                  BADGE_TONE_CLASS[badge.tone ?? 'neutral']
                }`}
              >
                {badge.text}
              </span>
            ))}
          </span>
        )}

        {isOpen && headerAction && (
          <span
            className="flex shrink-0 items-center gap-1"
            onClick={event => {
              event.preventDefault()
              event.stopPropagation()
            }}
            onMouseDown={event => event.stopPropagation()}
          >
            {headerAction}
          </span>
        )}

        {trailing && <span className="flex shrink-0 items-center gap-1.5">{trailing}</span>}

        {children !== undefined && children !== null && <ChevronIcon open={isOpen} />}

        {isRunning && (
          <span className="sr-only" role="status" aria-live="polite">
            工具正在运行
          </span>
        )}
      </summary>

      {(isOpen || keepMounted) && children !== undefined && children !== null && (
        <div
          hidden={!isOpen}
          className={`flex min-w-0 flex-col divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.07] dark:border-white/[0.07] ${contentClassName}`}
        >
          {children}
        </div>
      )}
    </details>
  )
}

export interface GlassToolCallSectionProps {
  readonly label?: ReactNode
  readonly action?: ReactNode
  readonly className?: string
  readonly children: ReactNode
}

/** 扁平分区块：直接承接外层玻璃卡片内壁，无内嵌边框，靠父级 1px 分割线分隔。 */
export function GlassToolCallSection({
  label,
  action,
  className = '',
  children,
}: GlassToolCallSectionProps) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 px-3 py-2 ${className}`}>
      {(label || action) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
              {label}
            </span>
          )}
          {action && <div className="flex items-center gap-1.5">{action}</div>}
        </div>
      )}
      {children}
    </div>
  )
}

export interface GlassToolCallMetaProps {
  readonly icon?: ReactNode
  readonly label?: ReactNode
  readonly value: ReactNode
  readonly extra?: ReactNode
  readonly className?: string
}

/** 扁平单行元信息条（用于搜索词、读取路径等），不套额外圆角框。 */
export function GlassToolCallMeta({
  icon,
  label,
  value,
  extra,
  className = '',
}: GlassToolCallMetaProps) {
  return (
    <div
      className={`flex min-w-0 flex-wrap items-center gap-2 px-3 py-2 text-xs text-neutral-600 dark:text-neutral-300 ${className}`}
    >
      {icon && (
        <span aria-hidden className="flex shrink-0 items-center text-neutral-400 dark:text-neutral-500">
          {icon}
        </span>
      )}
      {label && <span className="shrink-0 text-[11px] font-medium text-neutral-500 dark:text-neutral-400">{label}</span>}
      <span className="min-w-0 flex-1 break-words font-mono text-[12px] text-neutral-900 select-text dark:text-neutral-100">
        {value}
      </span>
      {extra && <span className="shrink-0 text-[11px] text-neutral-500 dark:text-neutral-400">{extra}</span>}
    </div>
  )
}

export interface GlassToolCallField {
  readonly key: string
  readonly value: ReactNode
  readonly multiline?: boolean
}

export interface GlassToolCallFieldsProps {
  readonly fields: readonly GlassToolCallField[]
  readonly className?: string
}

/**
 * 扁平参数表：短参数直接以极细行分隔平铺于卡片内，长文本字段自动落为独立水平分区，
 * 不再层层嵌套圆角内框。
 */
export function GlassToolCallFields({ fields, className = '' }: GlassToolCallFieldsProps) {
  if (fields.length === 0) return null
  const compact = fields.filter(f => !f.multiline)
  const multiline = fields.filter(f => f.multiline)

  return (
    <div className={`flex min-w-0 flex-col divide-y divide-black/[0.06] dark:divide-white/[0.07] ${className}`}>
      {compact.length > 0 && (
        <dl className="m-0 flex flex-col divide-y divide-black/[0.045] font-mono text-xs leading-relaxed dark:divide-white/[0.055]">
          {compact.map(field => (
            <div
              key={field.key}
              className="grid grid-cols-[minmax(76px,max-content)_minmax(0,1fr)] gap-3 px-3 py-1.5"
            >
              <dt className="text-neutral-500 dark:text-neutral-400">{field.key}</dt>
              <dd className="m-0 min-w-0 break-words text-neutral-900 select-text dark:text-neutral-100">
                {field.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {multiline.map(field => (
        <div key={field.key} className="flex min-w-0 flex-col gap-1 px-3 py-2">
          <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
            {field.key}
          </span>
          <pre className="m-0 max-h-60 overflow-auto font-mono text-xs leading-relaxed whitespace-pre-wrap break-words text-neutral-800 select-text dark:text-neutral-200">
            {field.value}
          </pre>
        </div>
      ))}
    </div>
  )
}

export interface GlassToolCallCodeProps {
  readonly code?: string
  readonly label?: ReactNode
  readonly meta?: ReactNode
  readonly prompt?: string
  readonly copyable?: boolean
  readonly copyLabel?: string
  readonly copiedLabel?: string
  readonly isError?: boolean
  readonly maxHeight?: number | string
  readonly className?: string
  readonly children?: ReactNode
}

/**
 * 扁平命令/输出区：直接作为卡片的一个水平分区渲染，无重复内层圆角边框；
 * 仅用极轻底色与水平分割线区分命令与标准输出。
 */
export function GlassToolCallCode({
  code,
  label,
  meta,
  prompt,
  copyable = false,
  copyLabel = '复制',
  copiedLabel = '已复制',
  isError = false,
  maxHeight = 260,
  className = '',
  children,
}: GlassToolCallCodeProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1400)
    return () => window.clearTimeout(timer)
  }, [copied])

  const handleCopy = () => {
    if (!code || typeof navigator === 'undefined' || !navigator.clipboard) return
    void navigator.clipboard.writeText(code).then(
      () => setCopied(true),
      () => undefined,
    )
  }

  return (
    <div
      data-error={isError ? 'true' : undefined}
      className={`flex min-w-0 flex-col gap-1 px-3 py-2 ${
        isError
          ? 'bg-[#ff383c]/[0.035] dark:bg-[#ff453a]/[0.05]'
          : 'bg-black/[0.015] dark:bg-white/[0.018]'
      } ${className}`}
    >
      {(label || meta || (copyable && code)) && (
        <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500 dark:text-neutral-400">
          <span className="flex min-w-0 items-center gap-1.5">
            {label && <span className="font-medium">{label}</span>}
            {meta && <code className="truncate font-mono opacity-80">{meta}</code>}
          </span>
          {copyable && code && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? copiedLabel : copyLabel}
              className="inline-flex h-5 shrink-0 cursor-pointer items-center gap-1 rounded-[5px] px-1.5 text-[11px] text-neutral-500 transition-colors hover:bg-black/[0.06] hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
            >
              {copied ? copiedLabel : copyLabel}
            </button>
          )}
        </div>
      )}

      <pre
        style={{ maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight }}
        className={`m-0 overflow-auto font-mono text-xs leading-relaxed whitespace-pre-wrap break-words select-text ${
          isError
            ? 'text-[#d9262a] dark:text-[#ff6961]'
            : 'text-neutral-800 dark:text-neutral-200'
        }`}
      >
        {prompt && (
          <span aria-hidden className="mr-1.5 text-[#0088ff] select-none dark:text-[#409cff]">
            {prompt}
          </span>
        )}
        {children ?? code}
      </pre>
    </div>
  )
}

export interface GlassThinkingBlockProps
  extends Omit<GlassToolCallProps, 'title' | 'summary' | 'status'> {
  /** 标签名，默认 `'Think'`。 */
  readonly label?: ReactNode
  /** 单行思考预览摘要。 */
  readonly preview?: ReactNode
  /** 是否处于实时思考流式生成中。 */
  readonly active?: boolean
}

function DefaultThinkingIcon({ active }: { readonly active: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`size-3.5 text-neutral-500 dark:text-neutral-400 ${
        active ? 'animate-pulse motion-reduce:animate-none' : ''
      }`}
    >
      <path d="M8 2.2 9.4 6l3.8 1.4-3.8 1.4L8 12.6 6.6 8.8 2.8 7.4 6.6 6 8 2.2Z" />
    </svg>
  )
}

/**
 * 思考/推理过程折叠块：与 `GlassToolCall` 共用同一套单层克制液态玻璃语汇，
 * 运行中提供柔和单色文字扫光，展开正文直接平铺在卡片内。
 */
export function GlassThinkingBlock({
  label = 'Think',
  preview,
  active = false,
  icon,
  contentClassName = '',
  hideSummaryWhenOpen = true,
  ...rest
}: GlassThinkingBlockProps) {
  return (
    <GlassToolCall
      title={label}
      summary={preview}
      status={active ? 'running' : 'idle'}
      icon={icon ?? <DefaultThinkingIcon active={active} />}
      hideSummaryWhenOpen={hideSummaryWhenOpen}
      contentClassName={`px-3 py-2 ${contentClassName}`}
      data-glass-thinking=""
      data-active={String(active)}
      {...rest}
    />
  )
}

export default GlassToolCall
