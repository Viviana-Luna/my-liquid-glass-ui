import { type ReactNode, type TextareaHTMLAttributes } from 'react';
export interface GlassTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
    readonly value?: string;
    readonly defaultValue?: string;
    readonly onValueChange?: (value: string) => void;
    readonly label?: ReactNode;
    readonly description?: ReactNode;
    readonly error?: ReactNode;
    /** 是否随输入内容自动撑高，默认 true。 */
    readonly autoResize?: boolean;
    /** 底部工具栏插槽（例如放入 AI 模型选择器、附件按钮、发送按钮）。 */
    readonly footer?: ReactNode;
    /** 是否显示字数统计，设置 maxLength 时默认显示。 */
    readonly showCount?: boolean;
}
export declare function GlassTextarea({ value, defaultValue, onValueChange, label, description, error, autoResize, footer, showCount, maxLength, rows, disabled, className, ...rest }: GlassTextareaProps): import("react").JSX.Element;
export default GlassTextarea;
