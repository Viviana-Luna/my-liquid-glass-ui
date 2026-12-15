import { type ReactNode } from 'react';
export interface GlassNumberInputProps {
    /** 表面材质：默认 `'flat'` 为紧凑步进框；需要单独玻璃囊时传 `'glass'`。 */
    readonly surface?: 'flat' | 'glass';
    readonly value?: number;
    readonly defaultValue?: number;
    readonly onValueChange?: (value: number) => void;
    readonly min?: number;
    readonly max?: number;
    readonly step?: number;
    readonly precision?: number;
    readonly label?: ReactNode;
    readonly suffix?: ReactNode;
    readonly size?: 'sm' | 'md' | 'lg';
    readonly disabled?: boolean;
    readonly className?: string;
}
export declare function GlassNumberInput({ surface, value, defaultValue, onValueChange, min, max, step, precision, label, suffix, size, disabled, className, }: GlassNumberInputProps): import("react").JSX.Element;
export default GlassNumberInput;
