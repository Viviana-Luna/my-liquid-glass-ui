import { type ReactNode } from 'react';
export type GlassTagColor = 'neutral' | 'blue' | 'emerald' | 'amber' | 'rose' | 'purple';
export interface GlassTagProps {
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
export declare function GlassTag({ color, dot, selectable, selected, defaultSelected, onSelectedChange, closable, onClose, size, icon, className, children, }: GlassTagProps): import("react").JSX.Element | null;
export default GlassTag;
