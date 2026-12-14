import { type ReactNode } from 'react';
export type GlassAlertVariant = 'info' | 'success' | 'warning' | 'error' | 'neutral';
export interface GlassAlertProps {
    readonly variant?: GlassAlertVariant;
    readonly title?: ReactNode;
    readonly children?: ReactNode;
    readonly icon?: ReactNode;
    readonly action?: ReactNode;
    readonly closable?: boolean;
    readonly onClose?: () => void;
    readonly className?: string;
}
export declare function GlassAlert({ variant, title, children, icon, action, closable, onClose, className, }: GlassAlertProps): import("react").JSX.Element | null;
export default GlassAlert;
