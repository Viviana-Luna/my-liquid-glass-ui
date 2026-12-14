import { type ReactNode } from 'react';
export interface GlassTableColumn<T> {
    readonly key: string;
    readonly title: ReactNode;
    readonly width?: string;
    readonly align?: 'left' | 'center' | 'right';
    readonly sortable?: boolean;
    readonly sortValue?: (row: T) => string | number;
    readonly render?: (row: T, index: number) => ReactNode;
}
export interface GlassTableProps<T extends object> {
    readonly columns: readonly GlassTableColumn<T>[];
    readonly data: readonly T[];
    readonly rowKey: (row: T, index: number) => string;
    readonly selectable?: boolean;
    readonly selectedKeys?: readonly string[];
    readonly onSelectedKeysChange?: (keys: string[]) => void;
    readonly compact?: boolean;
    readonly emptyText?: ReactNode;
    readonly onRowClick?: (row: T) => void;
    readonly className?: string;
}
export declare function GlassTable<T extends object>({ columns, data, rowKey, selectable, selectedKeys, onSelectedKeysChange, compact, emptyText, onRowClick, className, }: GlassTableProps<T>): import("react").JSX.Element;
export default GlassTable;
