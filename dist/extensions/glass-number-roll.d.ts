import { type CSSProperties, type ReactNode } from 'react';
export interface GlassNumberRollProps {
    /** 要展示的数值或时间文本（如 52.6、"2,480"、"23:21"、"09:30 AM"）。 */
    readonly value: string | number;
    /** 前缀插槽（如货币符号、图标）。 */
    readonly prefix?: ReactNode;
    /** 后缀插槽（如单位 "km"、"%"、"ms"）。 */
    readonly suffix?: ReactNode;
    /** 单列滚动时长（毫秒），默认跟随 GlassProvider tempo（default: 460ms, quick: 280ms）。 */
    readonly duration?: number;
    /** 相邻数字列之间的级联延迟（毫秒，默认 22ms）。 */
    readonly stagger?: number;
    readonly className?: string;
    readonly style?: CSSProperties;
}
/**
 * 双向模糊升降文本切换器（GlassTextSwap）：
 * 当文案变化（例如 "AM" -> "PM"、"Distance this day" -> "Distance this week"、"Monday" -> "Friday"）时，
 * 旧词向上轻微模糊淡出，新词从下方解模糊浮现，同时平滑过渡容器宽度，彻底消除生硬闪切。
 */
export interface GlassTextSwapProps {
    readonly text: string;
    readonly duration?: number;
    readonly className?: string;
}
export declare function GlassTextSwap({ text, duration, className }: GlassTextSwapProps): import("react").JSX.Element;
/**
 * 液态滚轮数字与时间显示器（GlassNumberRoll）：
 * 复刻官网级 Odometer 0-9 数字鼓轮滚动与位权对齐动画，专用于时间切换、指标跳变、倒计时与金额翻牌。
 */
export declare function GlassNumberRoll({ value, prefix, suffix, duration, stagger, className, style, }: GlassNumberRollProps): import("react").JSX.Element;
export default GlassNumberRoll;
