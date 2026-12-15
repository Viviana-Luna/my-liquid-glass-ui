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
    /** 表面材质：默认 `'flat'` 为虚线微透内嵌占位卡；独立放置在壁纸之上时传 `'glass'`。 */
    readonly surface?: 'flat' | 'glass';
    readonly icon?: ReactNode;
    readonly title?: ReactNode;
    readonly description?: ReactNode;
    readonly action?: ReactNode;
    readonly className?: string;
}
export declare function GlassEmpty({ surface, icon, title, description, action, className, }: GlassEmptyProps): import("react").JSX.Element;
export default GlassTimeline;
