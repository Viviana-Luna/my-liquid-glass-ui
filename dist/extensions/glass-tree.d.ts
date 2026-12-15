import { type MouseEvent, type ReactNode } from 'react';
export interface GlassTreeNode {
    readonly id: string;
    readonly label: ReactNode;
    readonly icon?: ReactNode;
    readonly badge?: ReactNode;
    readonly disabled?: boolean;
    /** 显式标明是否为叶子节点；配合 `loadData` 实现异步懒加载分支展开。 */
    readonly isLeaf?: boolean;
    readonly children?: readonly GlassTreeNode[];
}
export interface GlassTreeProps {
    readonly data: readonly GlassTreeNode[];
    readonly value?: string;
    readonly defaultValue?: string;
    readonly onValueChange?: (id: string, node: GlassTreeNode) => void;
    readonly expandedIds?: readonly string[];
    readonly defaultExpanded?: readonly string[];
    readonly onExpandedChange?: (ids: string[]) => void;
    /** 正在异步加载子节点的节点 ID 集合。 */
    readonly loadingIds?: readonly string[];
    /** 展开尚未加载子项的非叶节点时触发。 */
    readonly loadData?: (node: GlassTreeNode) => void | Promise<void>;
    /** 右键点击树节点回调。 */
    readonly onNodeContextMenu?: (event: MouseEvent<HTMLButtonElement>, node: GlassTreeNode) => void;
    /** 嵌入式模式：省去外层 GlassCard 边框与背景，直接融入宿主侧栏浮岛。 */
    readonly borderless?: boolean;
    readonly className?: string;
}
export declare function GlassTree({ data, value, defaultValue, onValueChange, expandedIds, defaultExpanded, onExpandedChange, loadingIds, loadData, onNodeContextMenu, borderless, className, }: GlassTreeProps): import("react").JSX.Element;
export default GlassTree;
