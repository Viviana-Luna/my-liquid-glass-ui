import type { ReactNode } from 'react';
import type { GlassTempo } from './engine';
import { type GlassFormSurface } from '../extensions/glass-form';
export type GlassSelectSize = 'sm' | 'md' | 'lg';
export type GlassSelectOption = {
    value: string;
    label: ReactNode;
    group?: string;
    disabled?: boolean;
};
export type GlassSelectProps = {
    /** 表面材质：位于 `<GlassForm>` 内时默认 `'field'`（克制内凹磨砂槽 + 磨砂浮层菜单），独立使用默认 `'glass'`。 */
    surface?: GlassFormSurface;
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
export declare function GlassSelect({ surface, label, 'aria-label': ariaLabel, options, value, defaultValue, onValueChange, placeholder, disabled, name, size, tempo, className, triggerClassName, contentClassName, }: GlassSelectProps): import("react").JSX.Element;
export default GlassSelect;
