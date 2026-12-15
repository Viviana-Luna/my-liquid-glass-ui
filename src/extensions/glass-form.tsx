'use client'

import {
  createContext,
  useContext,
  type FormEventHandler,
  type HTMLAttributes,
  type ReactNode,
} from 'react'

export type GlassFormSurface = 'glass' | 'field'

const GlassFormContext = createContext<GlassFormSurface>('glass')

/**
 * 读取当前所处的表单表面模式：
 * 位于 `<GlassForm>` 内时自动切换为 `'field'`（克制内凹磨砂输入槽），
 * 位于独立外部页面时保持 `'glass'`，确保现有浮窗外组件完全向后兼容。
 */
export function useGlassFormSurface(): GlassFormSurface {
  return useContext(GlassFormContext)
}

/* ==================== GlassForm ==================== */

export interface GlassFormProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onSubmit'> {
  /** 容器标签：默认 `'div'` 避免意外表单整页提交；需要原生提交时传 `'form'`。 */
  readonly as?: 'div' | 'form'
  /** 子控件默认表面模式，默认 `'field'`。 */
  readonly surface?: GlassFormSurface
  /** 原生表单提交回调（仅在 `as="form"` 时触发）。 */
  readonly onSubmit?: FormEventHandler<HTMLFormElement>
  /** 表单底部主操作区（如右对齐或左对齐保存按钮）。 */
  readonly footer?: ReactNode
  readonly children?: ReactNode
}

export function GlassForm({
  as = 'div',
  surface = 'field',
  onSubmit,
  footer,
  className = '',
  children,
  ...rest
}: GlassFormProps) {
  const classes = `flex flex-col gap-5 ${className}`

  const inner = (
    <GlassFormContext.Provider value={surface}>
      {children}
      {footer && <div className="flex flex-wrap items-center gap-2 pt-1">{footer}</div>}
    </GlassFormContext.Provider>
  )

  if (as === 'form') {
    return (
      <form
        onSubmit={onSubmit}
        className={classes}
        {...(rest as HTMLAttributes<HTMLFormElement>)}
      >
        {inner}
      </form>
    )
  }

  return (
    <div className={classes} {...(rest as HTMLAttributes<HTMLDivElement>)}>
      {inner}
    </div>
  )
}

/* ==================== GlassFormSection ==================== */

export interface GlassFormSectionProps {
  readonly title?: ReactNode
  readonly description?: ReactNode
  readonly action?: ReactNode
  /** 内部排布模式：`'rows'` 为苹果系统设置式横行分隔列表，`'grid'` 为多列字段网格，`'stack'` 为纵向堆叠。 */
  readonly layout?: 'rows' | 'grid' | 'stack'
  readonly columns?: 1 | 2 | 3
  readonly className?: string
  readonly bodyClassName?: string
  readonly children?: ReactNode
}

const GRID_COLUMNS: Record<1 | 2 | 3, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
}

const SECTION_SURFACE_CLS =
  'rounded-[14px] border border-black/[0.075] bg-white/62 shadow-[inset_0_1px_0_rgba(255,255,255,0.82),0_1px_2px_rgba(15,23,42,0.03)] dark:border-white/[0.085] dark:bg-white/[0.045] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_1px_3px_rgba(0,0,0,0.22)]'

export function GlassFormSection({
  title,
  description,
  action,
  layout = 'rows',
  columns = 2,
  className = '',
  bodyClassName = '',
  children,
}: GlassFormSectionProps) {
  const layoutCls =
    layout === 'rows'
      ? 'divide-y divide-black/[0.055] dark:divide-white/[0.065]'
      : layout === 'grid'
        ? `grid gap-3.5 p-4 ${GRID_COLUMNS[columns]}`
        : 'flex flex-col gap-3.5 p-4'

  return (
    <section className={`flex flex-col gap-2 ${className}`}>
      {(title || description || action) && (
        <div className="flex flex-wrap items-end justify-between gap-2 px-1">
          <div className="min-w-0">
            {title && (
              <h3 className="m-0 text-[13px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                {title}
              </h3>
            )}
            {description && (
              <p className="m-0 mt-0.5 text-[11.5px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                {description}
              </p>
            )}
          </div>
          {action && <div className="flex shrink-0 flex-wrap items-center gap-2">{action}</div>}
        </div>
      )}

      <div className={`${SECTION_SURFACE_CLS} ${layoutCls} ${bodyClassName}`}>{children}</div>
    </section>
  )
}

/* ==================== GlassFormRow ==================== */

export interface GlassFormRowProps {
  readonly label: ReactNode
  readonly description?: ReactNode
  readonly align?: 'center' | 'start'
  readonly className?: string
  readonly children?: ReactNode
}

export function GlassFormRow({
  label,
  description,
  align = 'center',
  className = '',
  children,
}: GlassFormRowProps) {
  return (
    <div
      className={`flex min-h-[46px] justify-between gap-4 px-4 py-2.5 transition-colors first:rounded-t-[13px] last:rounded-b-[13px] hover:bg-black/[0.018] dark:hover:bg-white/[0.02] ${
        align === 'start' ? 'items-start' : 'items-center'
      } ${className}`}
    >
      <div className="min-w-0 flex-1">
        <div className="text-[13px] leading-snug font-medium text-neutral-900 dark:text-neutral-100">
          {label}
        </div>
        {description && (
          <p className="m-0 mt-0.5 text-[11.5px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            {description}
          </p>
        )}
      </div>
      {children !== undefined && children !== null && (
        <div className="flex shrink-0 items-center gap-2">{children}</div>
      )}
    </div>
  )
}

/* ==================== GlassField ==================== */

export interface GlassFieldProps {
  readonly label?: ReactNode
  readonly htmlFor?: string
  readonly action?: ReactNode
  readonly hint?: ReactNode
  readonly error?: ReactNode
  readonly className?: string
  readonly children?: ReactNode
}

export function GlassField({
  label,
  htmlFor,
  action,
  hint,
  error,
  className = '',
  children,
}: GlassFieldProps) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      {(label || action) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={htmlFor}
              className="text-[12px] font-medium text-neutral-600 dark:text-neutral-300"
            >
              {label}
            </label>
          )}
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
      {error ? (
        <span className="text-[11.5px] font-medium text-rose-500">{error}</span>
      ) : (
        hint && (
          <span className="text-[11.5px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            {hint}
          </span>
        )
      )}
    </div>
  )
}

/* ==================== GlassPanel ==================== */

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  readonly padding?: 'none' | 'sm' | 'md'
  readonly subtle?: boolean
  readonly highlighted?: boolean
}

const PANEL_PADDING: Record<'none' | 'sm' | 'md', string> = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-4',
}

export function GlassPanel({
  padding = 'md',
  subtle = false,
  highlighted = false,
  className = '',
  children,
  ...rest
}: GlassPanelProps) {
  const toneCls = highlighted
    ? 'border-[#007AFF]/45 bg-[#007AFF]/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:border-[#409CFF]/45 dark:bg-[#409CFF]/[0.08]'
    : subtle
      ? 'border-black/[0.065] bg-black/[0.025] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:border-white/[0.075] dark:bg-white/[0.03] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]'
      : SECTION_SURFACE_CLS

  return (
    <div
      className={`rounded-[14px] border transition-colors ${toneCls} ${PANEL_PADDING[padding]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
