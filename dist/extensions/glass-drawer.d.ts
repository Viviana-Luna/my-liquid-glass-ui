import { type ReactNode } from 'react';
export type GlassDrawerSide = 'right' | 'left' | 'bottom';
export interface GlassDrawerProps {
    readonly open: boolean;
    readonly onOpenChange: (open: boolean) => void;
    readonly side?: GlassDrawerSide;
    readonly title?: ReactNode;
    readonly description?: ReactNode;
    readonly footer?: ReactNode;
    readonly className?: string;
    readonly children: ReactNode;
}
export declare function GlassDrawer({ open, onOpenChange, side, title, description, footer, className, children, }: GlassDrawerProps): import("react").ReactPortal | null;
export default GlassDrawer;
