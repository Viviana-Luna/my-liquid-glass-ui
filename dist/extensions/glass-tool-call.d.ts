/**
 * GlassToolCall & GlassThinkingBlock — 严格对齐官方 GlassAccordion / GlassCard 光学规范的
 * AI 工具调用折叠卡片与思考过程披露组件。
 *
 * 设计准则：
 * 1. 单层玻璃容器、零套娃框：仅最外层拥有圆角与极细明暗描边，内部信息条、参数表、命令与输出区
 *    全部平铺在容器内，仅以 1px 水平细线自然分区，彻底杜绝“大圈套小圈”；
 * 2. 静息折叠态极简通透，悬停轻亮，展开 / 运行中 / 报错时浮现中性磨砂玻璃与顶部微高光；
 * 3. 基于原生 `<details>`/`<summary>` 构建，兼容键盘、页内查找与按需挂载，
 *    支持可选 `optical` WebGL2 折射并在开合时自动派发 `glass-measure` 同步尺寸。
 */
import { type DetailsHTMLAttributes, type ReactNode } from 'react';
import { type GlassOptics } from '../liquid-glass/glass-layer';
export type GlassToolCallStatus = 'idle' | 'running' | 'success' | 'error' | 'interrupted';
export type GlassToolCallBadgeTone = 'neutral' | 'positive' | 'negative' | 'warning';
export interface GlassToolCallBadge {
    readonly text: ReactNode;
    readonly tone?: GlassToolCallBadgeTone;
}
export interface GlassToolCallProps extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, 'title' | 'open' | 'onToggle'> {
    /** 工具名称或动作标题（如 `"编辑文件"`、`"终端"`、`"搜索"`）。 */
    readonly title: ReactNode;
    /** 单行摘要（如文件路径、搜索词、命令预览）。 */
    readonly summary?: ReactNode;
    /** 悬停摘要行时的原生提示文本。 */
    readonly summaryTitle?: string;
    /** 当前执行状态。 */
    readonly status?: GlassToolCallStatus;
    /** 自定义前置图标；留空时按 `status` 呈现克制单色矢量状态图标。 */
    readonly icon?: ReactNode;
    /** 摘要行右侧的状态/统计胶囊（如 `+24` / `-8`、`exit 127`）。 */
    readonly badges?: readonly GlassToolCallBadge[];
    /** 位于折叠箭头前的常驻尾部内容。 */
    readonly trailing?: ReactNode;
    /** 仅在展开态内联显示在标题行右侧的轻操作（如「复制」「原始 JSON」），水平并排避免多占一行。 */
    readonly headerAction?: ReactNode;
    /**
     * 展开时是否自动隐藏标题行里的单行摘要（默认 `true`），
     * 避免与下方展开的完整命令、搜索词或路径内容重复；通用工具若摘要即动作名可设为 `false`。
     */
    readonly hideSummaryWhenOpen?: boolean;
    /** 受控展开态。 */
    readonly open?: boolean;
    /** 非受控初始展开态，默认 `false`。 */
    readonly defaultOpen?: boolean;
    /** 展开态变化回调。 */
    readonly onOpenChange?: (open: boolean) => void;
    /** 是否在折叠时保持主体挂载，默认 `false`（按需渲染，保障长对话列表性能）。 */
    readonly keepMounted?: boolean;
    /** 是否开启 WebGL2 `GlassLayer` 光学折射层（默认 `false`，长列表推荐保持 `false`）。 */
    readonly optical?: boolean;
    /** 覆盖默认玻璃光学参数（仅 `optical={true}` 生效）。 */
    readonly optics?: GlassOptics;
    /** 摘要行自定义类名。 */
    readonly summaryClassName?: string;
    /** 展开内容区自定义类名。 */
    readonly contentClassName?: string;
    readonly children?: ReactNode;
}
export declare function GlassToolCall({ title, summary, summaryTitle, status, icon, badges, trailing, headerAction, hideSummaryWhenOpen, open, defaultOpen, onOpenChange, keepMounted, optical, optics, summaryClassName, contentClassName, className, children, ...rest }: GlassToolCallProps): import("react").JSX.Element;
export interface GlassToolCallSectionProps {
    readonly label?: ReactNode;
    readonly action?: ReactNode;
    readonly className?: string;
    readonly children: ReactNode;
}
/** 扁平分区块：直接承接外层玻璃卡片内壁，无内嵌边框，靠父级 1px 分割线分隔。 */
export declare function GlassToolCallSection({ label, action, className, children, }: GlassToolCallSectionProps): import("react").JSX.Element;
export interface GlassToolCallMetaProps {
    readonly icon?: ReactNode;
    readonly label?: ReactNode;
    readonly value: ReactNode;
    readonly extra?: ReactNode;
    readonly className?: string;
}
/** 扁平单行元信息条（用于搜索词、读取路径等），不套额外圆角框。 */
export declare function GlassToolCallMeta({ icon, label, value, extra, className, }: GlassToolCallMetaProps): import("react").JSX.Element;
export interface GlassToolCallField {
    readonly key: string;
    readonly value: ReactNode;
    readonly multiline?: boolean;
}
export interface GlassToolCallFieldsProps {
    readonly fields: readonly GlassToolCallField[];
    readonly className?: string;
}
/**
 * 扁平参数表：短参数直接以极细行分隔平铺于卡片内，长文本字段自动落为独立水平分区，
 * 不再层层嵌套圆角内框。
 */
export declare function GlassToolCallFields({ fields, className }: GlassToolCallFieldsProps): import("react").JSX.Element | null;
export interface GlassToolCallCodeProps {
    readonly code?: string;
    readonly label?: ReactNode;
    readonly meta?: ReactNode;
    readonly prompt?: string;
    readonly copyable?: boolean;
    readonly copyLabel?: string;
    readonly copiedLabel?: string;
    readonly isError?: boolean;
    readonly maxHeight?: number | string;
    readonly className?: string;
    readonly children?: ReactNode;
}
/**
 * 扁平命令/输出区：直接作为卡片的一个水平分区渲染，无重复内层圆角边框；
 * 仅用极轻底色与水平分割线区分命令与标准输出。
 */
export declare function GlassToolCallCode({ code, label, meta, prompt, copyable, copyLabel, copiedLabel, isError, maxHeight, className, children, }: GlassToolCallCodeProps): import("react").JSX.Element;
export interface GlassThinkingBlockProps extends Omit<GlassToolCallProps, 'title' | 'summary' | 'status'> {
    /** 标签名，默认 `'Think'`。 */
    readonly label?: ReactNode;
    /** 单行思考预览摘要。 */
    readonly preview?: ReactNode;
    /** 是否处于实时思考流式生成中。 */
    readonly active?: boolean;
}
/**
 * 思考/推理过程折叠块：与 `GlassToolCall` 共用同一套单层克制液态玻璃语汇，
 * 运行中提供柔和单色文字扫光，展开正文直接平铺在卡片内。
 */
export declare function GlassThinkingBlock({ label, preview, active, icon, contentClassName, hideSummaryWhenOpen, ...rest }: GlassThinkingBlockProps): import("react").JSX.Element;
export default GlassToolCall;
