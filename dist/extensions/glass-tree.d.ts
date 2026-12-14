import { type ReactNode } from 'react';
export interface GlassTreeNode {
    readonly id: string;
    readonly label: ReactNode;
    readonly icon?: ReactNode;
    readonly badge?: ReactNode;
    readonly disabled?: boolean;
    readonly children?: readonly GlassTreeNode[];
}
export interface GlassTreeProps {
    readonly data: readonly GlassTreeNode[];
    readonly value?: string;
    readonly defaultValue?: string;
    readonly onValueChange?: (id: string, node: GlassTreeNode) => void;
    readonly defaultExpanded?: readonly string[];
    readonly className?: string;
}
export declare function GlassTree({ data, value, defaultValue, onValueChange, defaultExpanded, className, }: GlassTreeProps): import("react").JSX.Element;
export default GlassTree;
