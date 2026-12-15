/**
 * GlassNavMenu — 克制简洁的桌面侧栏导航菜单组件（用于设置中心、工作台分类等）。
 * 保持与 Apple macOS 侧栏及官方 GlassTabs 一致的中性毛玻璃选中态，
 * 完整支持方向键导航、`aria-current="page"` 与 `data-selected` 属性钩子。
 */
import type { ReactNode } from 'react';
export interface GlassNavMenuItem {
    readonly key: string;
    readonly label: ReactNode;
    readonly icon?: ReactNode;
    readonly badge?: ReactNode;
    readonly disabled?: boolean;
}
export interface GlassNavMenuProps {
    readonly items: readonly GlassNavMenuItem[];
    readonly value: string;
    readonly onValueChange: (key: string) => void;
    readonly 'aria-label'?: string;
    readonly className?: string;
    readonly itemClassName?: string;
}
export declare function GlassNavMenu({ items, value, onValueChange, 'aria-label': ariaLabel, className, itemClassName, }: GlassNavMenuProps): import("react").JSX.Element;
export default GlassNavMenu;
