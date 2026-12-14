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
    readonly className?: string;
    readonly children: ReactNode;
}
export declare function GlassTooltip({ content, shortcut, side, delay, disabled, className, children, }: GlassTooltipProps): import("react").JSX.Element;
export default GlassTooltip;
