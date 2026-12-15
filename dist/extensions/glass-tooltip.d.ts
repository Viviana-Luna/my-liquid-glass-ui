import { type ReactNode } from 'react';
export type GlassTooltipSide = 'top' | 'bottom' | 'left' | 'right';
export interface GlassTooltipProps {
    /** 悬浮提示内容。 */
    readonly content: ReactNode;
    /** 可选快捷键徽标（如 "⌘K"、"⇧⌘P"）。 */
    readonly shortcut?: string;
    /** 弹出方位，默认 'top'。 */
    readonly side?: GlassTooltipSide;
    /** 悬浮延迟毫秒数，默认 140ms。 */
    readonly delay?: number;
    /** 禁用提示。 */
    readonly disabled?: boolean;
    /** 直接将事件绑定到唯一子元素上，避免额外的 `inline-flex` 包裹破坏外层布局。 */
    readonly asChild?: boolean;
    /** 包裹触发元素的类名（仅 `asChild={false}` 时生效）。 */
    readonly triggerClassName?: string;
    readonly className?: string;
    readonly children: ReactNode;
}
export declare function GlassTooltip({ content, shortcut, side, delay, disabled, asChild, triggerClassName, className, children, }: GlassTooltipProps): import("react").JSX.Element;
export default GlassTooltip;
