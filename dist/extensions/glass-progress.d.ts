import type { ReactNode } from 'react';
export type GlassProgressColor = 'blue' | 'emerald' | 'amber' | 'rose' | 'purple';
export interface GlassProgressProps {
    /** 当前进度值（0 ~ max）。 */
    readonly value?: number;
    readonly max?: number;
    /** 形态：'bar' 线型进度条 | 'ring' 环形仪表。 */
    readonly variant?: 'bar' | 'ring';
    readonly color?: GlassProgressColor;
    /** 不确定进度波浪扫描态。 */
    readonly indeterminate?: boolean;
    readonly label?: ReactNode;
    readonly showValue?: boolean;
    readonly size?: 'sm' | 'md' | 'lg';
    readonly className?: string;
}
export declare function GlassProgress({ value, max, variant, color, indeterminate, label, showValue, size, className, }: GlassProgressProps): import("react").JSX.Element;
export default GlassProgress;
