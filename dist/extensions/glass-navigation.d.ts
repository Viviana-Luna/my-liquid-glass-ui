import { type ReactNode } from 'react';
export interface GlassPaginationProps {
    readonly page: number;
    readonly totalPages: number;
    readonly onPageChange: (page: number) => void;
    readonly siblingCount?: number;
    readonly size?: 'sm' | 'md';
    readonly className?: string;
}
export declare function GlassPagination({ page, totalPages, onPageChange, siblingCount, size, className, }: GlassPaginationProps): import("react").JSX.Element;
export interface GlassBreadcrumbItem {
    readonly key?: string;
    readonly label: ReactNode;
    readonly icon?: ReactNode;
    readonly href?: string;
    readonly onClick?: () => void;
}
export interface GlassBreadcrumbProps {
    readonly items: readonly GlassBreadcrumbItem[];
    readonly separator?: ReactNode;
    readonly pill?: boolean;
    readonly className?: string;
}
export declare function GlassBreadcrumb({ items, separator, pill, className, }: GlassBreadcrumbProps): import("react").JSX.Element;
export interface GlassKbdProps {
    readonly keys?: readonly string[];
    readonly children?: ReactNode;
    readonly className?: string;
}
export declare function GlassKbd({ keys, children, className }: GlassKbdProps): import("react").JSX.Element;
