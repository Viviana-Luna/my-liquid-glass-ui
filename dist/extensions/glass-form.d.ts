import { type FormEventHandler, type HTMLAttributes, type ReactNode } from 'react';
export type GlassFormSurface = 'glass' | 'field';
/**
 * 读取当前所处的表单表面模式：
 * 位于 `<GlassForm>` 内时自动切换为 `'field'`（克制内凹磨砂输入槽），
 * 位于独立外部页面时保持 `'glass'`，确保现有浮窗外组件完全向后兼容。
 */
export declare function useGlassFormSurface(): GlassFormSurface;
export interface GlassFormProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onSubmit'> {
    /** 容器标签：默认 `'div'` 避免意外表单整页提交；需要原生提交时传 `'form'`。 */
    readonly as?: 'div' | 'form';
    /** 子控件默认表面模式，默认 `'field'`。 */
    readonly surface?: GlassFormSurface;
    /** 原生表单提交回调（仅在 `as="form"` 时触发）。 */
    readonly onSubmit?: FormEventHandler<HTMLFormElement>;
    /** 表单底部主操作区（如右对齐或左对齐保存按钮）。 */
    readonly footer?: ReactNode;
    readonly children?: ReactNode;
}
export declare function GlassForm({ as, surface, onSubmit, footer, className, children, ...rest }: GlassFormProps): import("react").JSX.Element;
export interface GlassFormSectionProps {
    readonly title?: ReactNode;
    readonly description?: ReactNode;
    readonly action?: ReactNode;
    /** 内部排布模式：`'rows'` 为苹果系统设置式横行分隔列表，`'grid'` 为多列字段网格，`'stack'` 为纵向堆叠。 */
    readonly layout?: 'rows' | 'grid' | 'stack';
    readonly columns?: 1 | 2 | 3;
    readonly className?: string;
    readonly bodyClassName?: string;
    readonly children?: ReactNode;
}
export declare function GlassFormSection({ title, description, action, layout, columns, className, bodyClassName, children, }: GlassFormSectionProps): import("react").JSX.Element;
export interface GlassFormRowProps {
    readonly label: ReactNode;
    readonly description?: ReactNode;
    readonly align?: 'center' | 'start';
    readonly className?: string;
    readonly children?: ReactNode;
}
export declare function GlassFormRow({ label, description, align, className, children, }: GlassFormRowProps): import("react").JSX.Element;
export interface GlassFieldProps {
    readonly label?: ReactNode;
    readonly htmlFor?: string;
    readonly action?: ReactNode;
    readonly hint?: ReactNode;
    readonly error?: ReactNode;
    readonly className?: string;
    readonly children?: ReactNode;
}
export declare function GlassField({ label, htmlFor, action, hint, error, className, children, }: GlassFieldProps): import("react").JSX.Element;
export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
    readonly padding?: 'none' | 'sm' | 'md';
    readonly subtle?: boolean;
    readonly highlighted?: boolean;
}
export declare function GlassPanel({ padding, subtle, highlighted, className, children, ...rest }: GlassPanelProps): import("react").JSX.Element;
