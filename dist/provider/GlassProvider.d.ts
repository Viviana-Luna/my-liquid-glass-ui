/**
 * 全局液态玻璃配置器（GlassProvider）：
 * 统一挂载 <GlassStyles /> 核心关键帧与图层规则，同步明暗主题（.dark / data-mlg-theme）、
 * 全局动画节奏（setGlassTempo: 'default' | 'quick'）以及强调色令牌（--mlg-accent）。
 */
import { type CSSProperties, type ReactNode } from 'react';
import { type GlassTempo } from '../liquid-glass/engine';
export type ThemeMode = 'dark' | 'light' | 'system';
export interface GlassContextValue {
    readonly theme: ThemeMode;
    readonly isDark: boolean;
    readonly tempo: GlassTempo;
    readonly accentColor: string;
}
export declare function useGlassConfig(): GlassContextValue;
export interface GlassProviderProps {
    /** 明暗主题：'dark' | 'light' | 'system'（默认 'dark'）。 */
    readonly theme?: ThemeMode;
    /** 全局动效节奏：'default' | 'quick'（默认 'default'）。 */
    readonly tempo?: GlassTempo;
    /** 全局主强调色（默认苹果液态蓝 '#0066ff'）。 */
    readonly accentColor?: string;
    /** 是否将 .dark 类名与 data-mlg-theme 同步至 document.documentElement，使 Portal 弹窗/菜单自动继承明暗主题（默认 true）。 */
    readonly syncDocumentRoot?: boolean;
    readonly className?: string;
    readonly style?: CSSProperties;
    readonly children: ReactNode;
}
export declare function GlassProvider({ theme, tempo, accentColor, syncDocumentRoot, className, style, children, }: GlassProviderProps): import("react").JSX.Element;
