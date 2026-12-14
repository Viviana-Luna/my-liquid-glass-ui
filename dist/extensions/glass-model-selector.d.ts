import { type ReactNode } from 'react';
export type ReasoningEffortLevel = 'off' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
export interface ReasoningEffortOption {
    readonly value: ReasoningEffortLevel;
    readonly label: string;
    readonly description?: string;
    readonly budgetTokens?: number;
}
export declare const DEFAULT_REASONING_OPTIONS: readonly ReasoningEffortOption[];
export interface GlassReasoningBarProps {
    readonly value: ReasoningEffortLevel;
    readonly onValueChange: (level: ReasoningEffortLevel) => void;
    /** 当前模型支持的推理档位列表；默认 ['off', 'low', 'medium', 'high', 'xhigh']。 */
    readonly options?: readonly ReasoningEffortOption[];
    /** 左上角标题文案，默认 '推理等级'。 */
    readonly title?: ReactNode;
    /** 是否包裹带发光金/紫描边的暗色卡片外壳（默认 true，复刻原版卡片效果）。 */
    readonly framed?: boolean;
    /** 紧凑高度模式（适合直接嵌入窄工具条）。 */
    readonly size?: 'sm' | 'md';
    readonly disabled?: boolean;
    readonly className?: string;
}
export declare function GlassReasoningBar({ value, onValueChange, options, title, framed, size, disabled, className, }: GlassReasoningBarProps): import("react").JSX.Element;
export interface GlassModelItem {
    readonly id: string;
    readonly name: string;
    readonly badge?: string;
    readonly contextWindow?: string;
    readonly description?: string;
    readonly tags?: readonly string[];
    /**
     * 该模型支持的推理等级：
     * - 传入数组（如 `['off', 'low', 'medium', 'high', 'xhigh']`）：自动展示对应档位的星芒流光推理滑条；
     * - 传入 `false` 或不传：视为非推理模型，自动隐藏推理等级卡。
     */
    readonly reasoningEfforts?: readonly (ReasoningEffortLevel | ReasoningEffortOption)[] | false;
    readonly defaultReasoningEffort?: ReasoningEffortLevel;
    readonly disabled?: boolean;
}
export interface GlassModelProviderGroup {
    readonly id: string;
    readonly name: string;
    readonly icon?: ReactNode;
    readonly models: readonly GlassModelItem[];
}
export interface GlassModelSelection {
    readonly providerId: string;
    readonly modelId: string;
    readonly reasoningEffort?: ReasoningEffortLevel;
}
export interface GlassModelSelectorProps {
    readonly groups: readonly GlassModelProviderGroup[];
    readonly value?: GlassModelSelection;
    readonly defaultValue?: GlassModelSelection;
    readonly onValueChange?: (selection: GlassModelSelection, model: GlassModelItem) => void;
    /**
     * 是否在触发器外部下方也直接常驻展示星芒推理等级卡（默认 true）；
     * 注意：在打开的下拉菜单底部也会自动内置该星芒推理等级卡，方便一键选模型+拉推理强度。
     */
    readonly showInlineReasoningBar?: boolean;
    /** 推理卡左上角标题（默认 '推理等级'）。 */
    readonly reasoningTitle?: ReactNode;
    readonly searchable?: boolean;
    readonly compact?: boolean;
    readonly className?: string;
}
export declare function GlassModelSelector({ groups, value, defaultValue, onValueChange, showInlineReasoningBar, reasoningTitle, searchable, compact, className, }: GlassModelSelectorProps): import("react").JSX.Element;
export default GlassModelSelector;
