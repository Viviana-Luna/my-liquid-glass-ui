import type { ReactNode } from 'react';
export type GlassTimelineStatus = 'completed' | 'active' | 'warning' | 'error' | 'pending';
export interface GlassTimelineItem {
    readonly id: string;
    readonly title: ReactNode;
    readonly description?: ReactNode;
    readonly time?: ReactNode;
    readonly meta?: ReactNode;
    readonly status?: GlassTimelineStatus;
}
export interface GlassTimelineProps {
    readonly items: readonly GlassTimelineItem[];
    readonly className?: string;
}
export declare function GlassTimeline({ items, className }: GlassTimelineProps): import("react").JSX.Element;
export interface GlassEmptyProps {
    readonly icon?: ReactNode;
    readonly title?: ReactNode;
    readonly description?: ReactNode;
    readonly action?: ReactNode;
    readonly className?: string;
}
export declare function GlassEmpty({ icon, title, description, action, className, }: GlassEmptyProps): import("react").JSX.Element;
export default GlassTimeline;
