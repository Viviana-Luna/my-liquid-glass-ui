/**
 * GlassContextMenu — 桌面级右键/锚点上下文菜单组件。
 * 与官方 GlassDropdownMenu / GlassDialog 共用同一套 PANE 光学参数与中性磨砂玻璃表面，
 * 支持右键触发、受控坐标、视口防溢出、键盘上下选择与 Escape / 外部点击关闭。
 */
import { type ReactNode } from 'react';
export interface GlassContextMenuItem {
    readonly key: string;
    readonly type?: 'item' | 'divider';
    readonly label?: ReactNode;
    readonly icon?: ReactNode;
    readonly shortcut?: string;
    readonly disabled?: boolean;
    readonly danger?: boolean;
    readonly onSelect?: () => void;
}
export interface GlassContextMenuProps {
    /** 菜单项列表（支持普通项、危险项与分割线）。 */
    readonly items: readonly GlassContextMenuItem[];
    /** 统一点击回调（若某一项同时定义了 `onSelect`，两者都会执行）。 */
    readonly onSelect?: (key: string) => void;
    /** 是否禁用触发。 */
    readonly disabled?: boolean;
    /** 触发方式，默认 `'contextMenu'`（右键）。 */
    readonly trigger?: 'contextMenu' | 'click';
    /** 菜单面板自定义类名。 */
    readonly menuClassName?: string;
    /** 包裹触发区域的类名（默认 `contents`，不破坏外层 flex/grid 布局）。 */
    readonly wrapperClassName?: string;
    readonly children: ReactNode;
}
export declare function GlassContextMenu({ items, onSelect, disabled, trigger, menuClassName, wrapperClassName, children, }: GlassContextMenuProps): import("react").JSX.Element;
export default GlassContextMenu;
