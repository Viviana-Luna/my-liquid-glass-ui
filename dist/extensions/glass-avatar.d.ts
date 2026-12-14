import { type ReactNode } from 'react';
export type GlassAvatarStatus = 'online' | 'busy' | 'away' | 'offline';
export type GlassAvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export interface GlassAvatarProps {
    readonly src?: string;
    readonly alt?: string;
    readonly name?: string;
    readonly fallback?: ReactNode;
    readonly size?: GlassAvatarSize;
    readonly shape?: 'circle' | 'squircle';
    readonly status?: GlassAvatarStatus;
    readonly gradient?: string;
    readonly className?: string;
}
export declare function GlassAvatar({ src, alt, name, fallback, size, shape, status, gradient, className, }: GlassAvatarProps): import("react").JSX.Element;
export interface GlassAvatarGroupProps {
    readonly max?: number;
    readonly size?: GlassAvatarSize;
    readonly className?: string;
    readonly children: ReactNode;
}
export declare function GlassAvatarGroup({ max, size, className, children, }: GlassAvatarGroupProps): import("react").JSX.Element;
export default GlassAvatar;
