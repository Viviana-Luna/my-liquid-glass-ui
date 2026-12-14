import type { CSSProperties } from 'react';
export interface GlassSkeletonProps {
    readonly variant?: 'text' | 'circle' | 'rect' | 'card';
    readonly width?: number | string;
    readonly height?: number | string;
    readonly lines?: number;
    readonly animated?: boolean;
    readonly className?: string;
    readonly style?: CSSProperties;
}
export declare function GlassSkeleton({ variant, width, height, lines, animated, className, style, }: GlassSkeletonProps): import("react").JSX.Element;
export default GlassSkeleton;
