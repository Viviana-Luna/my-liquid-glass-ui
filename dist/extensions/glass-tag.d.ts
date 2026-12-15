import { type ReactNode } from 'react';
export type GlassTagColor = 'neutral' | 'blue' | 'emerald' | 'amber' | 'rose' | 'purple';
/** 标签表面材质：默认 `'flat'` 为克制扁平徽标，避免浮窗内泛滥；需要浮在壁纸或立绘上方时传 `'glass'`。 */
export type GlassTagSurface = 'flat' | 'glass';
export interface GlassTagProps {
    readonly surface?: GlassTagSurface;
    readonly color?: GlassTagColor;
    readonly dot?: boolean;
    readonly selectable?: boolean;
    readonly selected?: boolean;
    readonly defaultSelected?: boolean;
    readonly onSelectedChange?: (selected: boolean) => void;
    readonly closable?: boolean;
    readonly onClose?: () => void;
    readonly size?: 'sm' | 'md';
    readonly icon?: ReactNode;
    readonly className?: string;
    readonly children: ReactNode;
}
export declare function GlassTag({ surface, color, dot, selectable, selected, defaultSelected, onSelectedChange, closable, onClose, size, icon, className, children, }: GlassTagProps): import("react").JSX.Element | null;
export default GlassTag;
