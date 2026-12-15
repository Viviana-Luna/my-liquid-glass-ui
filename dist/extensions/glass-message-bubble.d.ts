/**
 * GlassMessageBubble & GlassMessageNotice — 严格对齐官方 GlassCard / Apple HIG 光学克制标准的
 * 对话消息气泡与轮次状态提示组件。
 *
 * 设计准则：
 * 1. 中性通透、绝不五彩斑斓：浅色为高纯度柔白磨砂，深色为冷炭灰配合极细内高光描边；
 * 2. 支持真实 WebGL2 四角独立圆角折射（`optical`），同时提供零开销的同源 CSS 光学回退以适配长对话虚拟列表；
 * 3. 保留完整无障碍语义与 `prefers-reduced-motion` / `forced-colors` 降级。
 */
import { type HTMLAttributes, type ReactNode } from 'react';
import { type GlassOptics } from '../liquid-glass/glass-layer';
export type GlassMessageRole = 'user' | 'assistant' | 'system';
export type GlassMessageSurface = 'glass' | 'subtle' | 'plain';
export type GlassMessageStatus = 'waiting' | 'streaming' | 'settled' | 'interrupted' | 'error';
export interface GlassMessageBubbleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'role'> {
    /** 消息角色：`'user'` 右对齐玻璃气泡、`'assistant'` 左对齐阅读流、`'system'` 居中/通栏提示。 */
    readonly role?: GlassMessageRole;
    /** 表面材质：默认 `user` 为 `'glass'`，`assistant` 为 `'plain'`，`system` 为 `'subtle'`。 */
    readonly surface?: GlassMessageSurface;
    /**
     * 是否启用实时 WebGL2 光学折射层（默认在 `surface="glass"` 时开启）。
     * 在超长虚拟滚动列表中可设为 `false`，回退至同源 CSS 磨砂光学令牌以确保 60fps。
     */
    readonly optical?: boolean;
    /** 消息生命周期状态，用于标注生成中或已中断状态。 */
    readonly status?: GlassMessageStatus;
    /** 中断态文案（默认 `'已停止生成'`）。 */
    readonly interruptedLabel?: ReactNode;
    /** 气泡顶部附件区（如图片缩略图、文件卡片）。 */
    readonly attachments?: ReactNode;
    /** 可选头部元信息（如角色名、模型标识）。 */
    readonly header?: ReactNode;
    /** 可选正文底部附属内容（位于气泡内）。 */
    readonly footer?: ReactNode;
    /** 气泡外下方的操作栏插槽（如复制、点赞/点踩、时间戳）。 */
    readonly actions?: ReactNode;
    /** 操作栏显示策略：`'always'` 常显，`'hover'` 悬浮或聚焦时平滑显现。 */
    readonly actionsVisibility?: 'always' | 'hover';
    /** 可选时间标签（若已放在 `actions` 中可不传）。 */
    readonly timestamp?: ReactNode;
    /** 清晰玻璃层遮盖度（0–1），传给 `GlassLayer` 与 CSS 回退。 */
    readonly tint?: number;
    /** 清晰玻璃层磨砂模糊像素（默认 6）。 */
    readonly blur?: number;
    /** 透传给底层 `GlassLayer` 的精细光学覆写。 */
    readonly optics?: GlassOptics;
    /** 作用在消息正文气泡容器本身的额外类名。 */
    readonly bubbleClassName?: string;
    readonly children?: ReactNode;
}
export declare function GlassMessageBubble({ role, surface, optical, status, interruptedLabel, attachments, header, footer, actions, actionsVisibility, timestamp, tint, blur, optics, bubbleClassName, className, style, children, ...rest }: GlassMessageBubbleProps): import("react").JSX.Element;
export type GlassMessageNoticeSeverity = 'info' | 'warning' | 'error';
export interface GlassMessageNoticeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    readonly severity?: GlassMessageNoticeSeverity;
    readonly title: ReactNode;
    readonly description?: ReactNode;
    readonly code?: ReactNode;
    readonly action?: ReactNode;
    readonly className?: string;
}
/**
 * 轮次级状态提示条（运行失败、截断警告、系统通知）：
 * 采用克制的中性磨砂表面与 7px 苹果语义圆点，不喧宾夺主地融入对话流。
 */
export declare function GlassMessageNotice({ severity, title, description, code, action, className, ...rest }: GlassMessageNoticeProps): import("react").JSX.Element;
export default GlassMessageBubble;
