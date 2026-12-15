import type { ReactNode } from 'react';
import type { GlassTempo } from './engine';
export type GlassSelectSize = 'sm' | 'md' | 'lg';
export type GlassSelectOption = {
    value: string;
    label: ReactNode;
    group?: string;
    disabled?: boolean;
};
export type GlassSelectProps = {
    label?: ReactNode;
    'aria-label'?: string;
    options: readonly GlassSelectOption[];
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string | null) => void;
    placeholder?: string;
    disabled?: boolean;
    name?: string;
    size?: GlassSelectSize;
    /** `quick`: it opens in 250 ms and shuts in 200 (Emil Kowalski's timings for a list that opens), the same motion played faster. Default: the page's tempo (`setGlassTempo`), else `default`, the time it was made with. */
    tempo?: GlassTempo;
    className?: string;
    triggerClassName?: string;
    contentClassName?: string;
};
export declare function GlassSelect({ label, 'aria-label': ariaLabel, options, value, defaultValue, onValueChange, placeholder, disabled, name, size, tempo, className, triggerClassName, contentClassName, }: GlassSelectProps): import("react").JSX.Element;
export default GlassSelect;
