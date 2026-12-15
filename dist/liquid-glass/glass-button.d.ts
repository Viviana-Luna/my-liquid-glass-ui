import { Button } from '@ui-sdk/react/button';
import { type ComponentProps, type ReactNode } from 'react';
import type { GlassTempo } from './engine';
import { type GlassMaterial } from './glass-layer';
export type GlassButtonSize = 'sm' | 'md' | 'lg' | 'xl';
/** 按钮表面层级：`glass` 为真实液态玻璃；`primary`/`subtle`/`ghost`/`solid`/`danger` 用于浮窗或卡片内部，避免玻璃叠玻璃。 */
export type GlassButtonVariant = 'glass' | 'primary' | 'subtle' | 'ghost' | 'solid' | 'danger';
export type GlassButtonProps = {
    children?: ReactNode;
    /** 表面变体：默认 `'glass'`（保持既有液态玻璃行为），浮窗内部建议使用 `'primary'` / `'subtle'` / `'ghost'` / `'solid'` / `'danger'`。 */
    variant?: GlassButtonVariant;
    /** Glass look (仅在 `variant="glass"` 时生效). Default `clear`. */
    material?: GlassMaterial;
    size?: GlassButtonSize;
    /** An icon element (e.g. a Hugeicons icon). */
    icon?: ReactNode;
    iconPosition?: 'start' | 'end';
    /** Clear glass: how much tint covers the backdrop (0–1). */
    tint?: number;
    /** Hold and drag: the button follows the pointer a little way, stretches along the pull and swings back when let go. Default `true`. */
    pull?: boolean;
    /** Render the glass on the single child element (e.g. a router `<Link>`) instead of a `<button>`. */
    asChild?: boolean;
    /** `quick`: a label or an icon that changes comes in over 250 ms instead of about 400 (Emil Kowalski's timings). Default: the page's tempo (`setGlassTempo`), else `default`. */
    tempo?: GlassTempo;
    className?: string;
} & Omit<ComponentProps<typeof Button>, 'children' | 'className' | 'render'>;
export declare function GlassButton({ children, variant, material, size, icon, iconPosition, tint, pull, asChild, tempo, className, type, ...rest }: GlassButtonProps): import("react").JSX.Element;
export default GlassButton;
