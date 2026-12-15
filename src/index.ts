/**
 * My Liquid Glass UI (my-liquid-glass-ui)
 * 唯一公开入口：
 * 1. 100% 完整收录 https://liquidglass.onemorethink.dev/docs 全部 22 个官方 WebGL2 组件与变体；
 * 2. 扩展 19 类桌面端 / AI 工作台高频液态玻璃组件（含对话消息气泡、工具调用与思考折叠块、
 *    右键菜单、侧栏导航菜单、模型选择器与推理强度滑条等）；
 * 3. 同步提供类 Ant Design / Element UI 简洁标准组件别名。
 */
import './styles/index.css'

// ==================== 全局配置器 ====================
export {
  GlassProvider,
  useGlassConfig,
  type GlassContextValue,
  type GlassProviderProps,
  type ThemeMode,
} from './provider/GlassProvider'

// ==================== 底层光学引擎与图层原语 ====================
export {
  glassTempo,
  QUICK,
  setGlassTempo,
  type GlassTempo,
} from './liquid-glass/engine'

export {
  followGlass,
  GLASS_CSS,
  GLASS_REVEAL,
  GlassLayer,
  GlassReveal,
  GlassStyles,
  GlassSwap,
  lightGlass,
  useGlassTempo,
  type GlassDroplet,
  type GlassLayerProps,
  type GlassMaterial,
  type GlassOptics,
} from './liquid-glass/glass-layer'

export { GlassLens, type GlassLensProps } from './liquid-glass/glass-lens'

export {
  GlassPopupAnchor,
  GlassPopupSurface,
  GlassPopupText,
  SURFACE_CARD,
  useGlassPopup,
  type GlassPopup,
  type GlassPopupFrom,
  type GlassPopupOpening,
} from './liquid-glass/glass-popup'

export {
  canGather,
  GATHER,
  gatherPage,
  leanPage,
  warmLean,
} from './liquid-glass/glass-gather'

// ==================== 1. Button ====================
export {
  GlassButton,
  GlassButton as Button,
  type GlassButtonProps,
  type GlassButtonProps as ButtonProps,
  type GlassButtonSize,
  type GlassButtonVariant,
  type GlassButtonVariant as ButtonVariant,
} from './liquid-glass/glass-button'

// ==================== 2. Action Button ====================
export {
  GlassActionButton,
  GlassActionButton as ActionButton,
  type GlassActionButtonProps,
  type GlassActionButtonProps as ActionButtonProps,
  type GlassActionState,
  type GlassActionSweep,
} from './liquid-glass/glass-action-button'

// ==================== 3. Tabs ====================
export {
  GlassTabs,
  GlassTabs as Tabs,
  GlassTabs as Segmented,
  type GlassTabOption,
  type GlassTabsProps,
  type GlassTabsProps as TabsProps,
} from './liquid-glass/glass-tabs'

// ==================== 4. Badge ====================
export {
  GlassBadge,
  GlassBadge as Badge,
  type GlassBadgeProps,
  type GlassBadgeProps as BadgeProps,
} from './liquid-glass/glass-badge'

// ==================== 5. Slide to Confirm ====================
export {
  GlassSlideToConfirm,
  GlassSlideToConfirm as SlideToConfirm,
  type GlassSlideSize,
  type GlassSlideState,
  type GlassSlideToConfirmProps,
} from './liquid-glass/glass-slide-to-confirm'

// ==================== 6. Card ====================
export {
  GlassCard,
  GlassCard as Card,
  type GlassCardProps,
  type GlassCardProps as CardProps,
} from './liquid-glass/glass-card'

// ==================== 7. Slider ====================
export {
  RangeSlider,
  RangeSlider as Slider,
  RangeSlider as GlassSlider,
  type RangeSliderProps,
  type RangeSliderProps as SliderProps,
} from './liquid-glass/controls/RangeSlider'

// ==================== 8. Switch ====================
export {
  Switch,
  Switch as GlassSwitch,
  type SwitchProps,
} from './liquid-glass/controls/Switch'

// ==================== 9. Checkbox & Icon ====================
export {
  Checkbox,
  Checkbox as GlassCheckbox,
  useGlassCap,
  type CheckboxProps,
} from './liquid-glass/controls/Checkbox'

export {
  Icon,
  iconNames,
  iconShapes,
  type IconName,
  type IconProps,
} from './liquid-glass/controls/Icon'

// ==================== 10. Select ====================
export {
  GlassSelect,
  GlassSelect as Select,
  type GlassSelectOption,
  type GlassSelectProps,
  type GlassSelectProps as SelectProps,
  type GlassSelectSize,
} from './liquid-glass/glass-select'

// ==================== 11. Button Group ====================
export {
  GlassButtonGroup,
  GlassButtonGroup as ButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupItem as ButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupSeparator as ButtonGroupSeparator,
  GlassButtonGroupText,
  GlassButtonGroupText as ButtonGroupText,
  type GlassButtonGroupItemProps,
  type GlassButtonGroupOrientation,
  type GlassButtonGroupProps,
  type GlassButtonGroupSize,
} from './liquid-glass/glass-button-group'

// ==================== 12. Dropdown Menu ====================
export {
  GlassDropdownMenu,
  GlassDropdownMenu as DropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
  type GlassDropdownMenuContentProps,
  type GlassDropdownMenuItemProps,
  type GlassDropdownMenuProps,
  type GlassDropdownMenuTriggerProps,
} from './liquid-glass/glass-dropdown-menu'

// ==================== 13. Popover ====================
export {
  GlassPopover,
  GlassPopover as Popover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
  type GlassPopoverCloseProps,
  type GlassPopoverContentProps,
  type GlassPopoverProps,
  type GlassPopoverTriggerProps,
} from './liquid-glass/glass-popover'

// ==================== 14. Menu ====================
export {
  GlassMenu,
  GlassMenu as Menu,
  GlassMenuCheckboxItem,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
  GlassMenuShortcut,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
  type GlassMenuCheckboxItemProps,
  type GlassMenuContentProps,
  type GlassMenuItemProps,
  type GlassMenuProps,
  type GlassMenuRadioItemProps,
  type GlassMenuSubTriggerProps,
  type GlassMenuTriggerProps,
} from './liquid-glass/glass-menu'

// ==================== 15. Search ====================
export {
  GlassSearch,
  GlassSearch as Search,
  SEARCH,
  SEARCH_QUICK,
  type GlassSearchItem,
  type GlassSearchLayer,
  type GlassSearchProps,
} from './liquid-glass/glass-search'

// ==================== 16. Input & Field ====================
export {
  GlassInput,
  GlassInput as Input,
  GlassInputError,
  INPUT_ERROR,
  INPUT_SHAKE,
  type GlassInputErrorProps,
  type GlassInputProps,
  type GlassInputProps as InputProps,
  type GlassInputSize,
} from './liquid-glass/glass-input'

export {
  Field,
  FieldDescription,
  FieldLabel,
} from '@ui-sdk/react/field'

// ==================== 17. Dialog ====================
export {
  createAlertDialogController,
  createConfirm,
  createDialogController,
  GlassDialog,
  GlassDialog as Dialog,
  GlassDialog as Modal,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
  GlassDialogTrigger,
  type GlassDialogCloseProps,
  type GlassDialogContentProps,
  type GlassDialogDescriptionProps,
  type GlassDialogProps,
  type GlassDialogTitleProps,
  type GlassDialogTriggerProps,
} from './liquid-glass/glass-dialog'

// ==================== 18. Accordion ====================
export {
  createAccordionController,
  GlassAccordion,
  GlassAccordion as Accordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
  type GlassAccordionContentProps,
  type GlassAccordionControlProps,
  type GlassAccordionItemProps,
  type GlassAccordionListProps,
  type GlassAccordionProps,
  type GlassAccordionTriggerProps,
  type GlassAccordionVariant,
} from './liquid-glass/glass-accordion'

// ==================== 19. Toast ====================
export {
  ARRIVE,
  GlassToast,
  GlassToastAction,
  GlassToastClose,
  GlassToastDescription,
  GlassToaster,
  GlassToaster as Toaster,
  GlassToastTitle,
  HAZE,
  LEAVE,
  type GlassToasterProps,
  type GlassToastOffset,
  type GlassToastOffset as ToastOffset,
  type GlassToastPosition,
  type GlassToastPosition as ToastPosition,
  type GlassToastProps,
} from './liquid-glass/glass-toast'

export {
  createToaster,
  toast,
  type ToastData,
  type ToastItem,
} from '@ui-sdk/react/toast'

// ==================== 20. Date Reel ====================
export {
  DATE_REEL,
  GlassDateReel,
  GlassDateReel as DateReel,
  type GlassDateReelMode,
  type GlassDateReelProps,
} from './liquid-glass/glass-date-reel'

// ==================== 21. Sweep ====================
export {
  pullPage,
  SWEEP,
  SWEEP_CSS,
  sweepFrom,
  sweepPage,
  warmSweep,
  type SweepFrom,
  type SweepLook,
  type SweepOptions,
  type SweepWave,
} from './liquid-glass/glass-sweep'

// ==================== 22. Carousel ====================
export {
  CAROUSEL,
  createCarouselController,
  GlassCarousel,
  GlassCarousel as Carousel,
  GlassCarouselControls,
  GlassCarouselIndicators,
  GlassCarouselItem,
  GlassCarouselNext,
  GlassCarouselPlay,
  GlassCarouselPrevious,
  GlassCarouselSlides,
  type GlassCarouselControlsProps,
  type GlassCarouselIndicatorsProps,
  type GlassCarouselItemProps,
  type GlassCarouselPlayProps,
  type GlassCarouselProps,
  type GlassCarouselSlidesProps,
  type GlassCarouselStepProps,
} from './liquid-glass/glass-carousel'

// ==================== 23. Number Roll & Text Swap ====================
export {
  GlassNumberRoll,
  GlassNumberRoll as NumberRoll,
  GlassTextSwap,
  GlassTextSwap as TextSwap,
  type GlassNumberRollProps,
  type GlassNumberRollProps as NumberRollProps,
  type GlassTextSwapProps,
  type GlassTextSwapProps as TextSwapProps,
} from './extensions/glass-number-roll'

// ==================== 24. Tooltip ====================
export {
  GlassTooltip,
  GlassTooltip as Tooltip,
  type GlassTooltipProps,
  type GlassTooltipProps as TooltipProps,
  type GlassTooltipSide,
} from './extensions/glass-tooltip'

// ==================== 25. Alert ====================
export {
  GlassAlert,
  GlassAlert as Alert,
  type GlassAlertProps,
  type GlassAlertProps as AlertProps,
  type GlassAlertVariant,
} from './extensions/glass-alert'

// ==================== 26. Textarea ====================
export {
  GlassTextarea,
  GlassTextarea as Textarea,
  type GlassTextareaProps,
  type GlassTextareaProps as TextareaProps,
} from './extensions/glass-textarea'

// ==================== 27. Number Input ====================
export {
  GlassNumberInput,
  GlassNumberInput as NumberInput,
  type GlassNumberInputProps,
  type GlassNumberInputProps as NumberInputProps,
} from './extensions/glass-number-input'

// ==================== 28. Tag / Chip ====================
export {
  GlassTag,
  GlassTag as Tag,
  GlassTag as Chip,
  type GlassTagColor,
  type GlassTagProps,
  type GlassTagProps as TagProps,
  type GlassTagSurface,
  type GlassTagSurface as TagSurface,
} from './extensions/glass-tag'

// ==================== 29. Avatar & Avatar Group ====================
export {
  GlassAvatar,
  GlassAvatar as Avatar,
  GlassAvatarGroup,
  GlassAvatarGroup as AvatarGroup,
  type GlassAvatarGroupProps,
  type GlassAvatarProps,
  type GlassAvatarProps as AvatarProps,
  type GlassAvatarSize,
  type GlassAvatarStatus,
} from './extensions/glass-avatar'

// ==================== 30. Progress ====================
export {
  GlassProgress,
  GlassProgress as Progress,
  type GlassProgressColor,
  type GlassProgressProps,
  type GlassProgressProps as ProgressProps,
} from './extensions/glass-progress'

// ==================== 31. Skeleton ====================
export {
  GlassSkeleton,
  GlassSkeleton as Skeleton,
  type GlassSkeletonProps,
  type GlassSkeletonProps as SkeletonProps,
} from './extensions/glass-skeleton'

// ==================== 32. Drawer / Sheet ====================
export {
  GlassDrawer,
  GlassDrawer as Drawer,
  GlassDrawer as Sheet,
  type GlassDrawerProps,
  type GlassDrawerProps as DrawerProps,
  type GlassDrawerSide,
} from './extensions/glass-drawer'

// ==================== 33. Tree ====================
export {
  GlassTree,
  GlassTree as Tree,
  type GlassTreeNode,
  type GlassTreeProps,
  type GlassTreeProps as TreeProps,
} from './extensions/glass-tree'

// ==================== 34. Table ====================
export {
  GlassTable,
  GlassTable as Table,
  type GlassTableColumn,
  type GlassTableProps,
  type GlassTableProps as TableProps,
} from './extensions/glass-table'

// ==================== 35. Pagination, Breadcrumb & Kbd ====================
export {
  GlassBreadcrumb,
  GlassBreadcrumb as Breadcrumb,
  GlassKbd,
  GlassKbd as Kbd,
  GlassPagination,
  GlassPagination as Pagination,
  type GlassBreadcrumbItem,
  type GlassBreadcrumbProps,
  type GlassKbdProps,
  type GlassPaginationProps,
  type GlassPaginationProps as PaginationProps,
} from './extensions/glass-navigation'

// ==================== 36. Timeline & Empty ====================
export {
  GlassEmpty,
  GlassEmpty as Empty,
  GlassTimeline,
  GlassTimeline as Timeline,
  type GlassEmptyProps,
  type GlassTimelineItem,
  type GlassTimelineProps,
  type GlassTimelineProps as TimelineProps,
  type GlassTimelineStatus,
} from './extensions/glass-timeline'

// ==================== 37. Model Selector & Glowing Reasoning Bar ====================
export {
  DEFAULT_REASONING_OPTIONS,
  GlassModelSelector,
  GlassModelSelector as ModelSelector,
  GlassReasoningBar,
  GlassReasoningBar as ReasoningBar,
  type GlassModelItem,
  type GlassModelProviderGroup,
  type GlassModelSelection,
  type GlassModelSelectorProps,
  type GlassModelSelectorProps as ModelSelectorProps,
  type GlassReasoningBarProps,
  type GlassReasoningBarProps as ReasoningBarProps,
  type ReasoningEffortLevel,
  type ReasoningEffortOption,
} from './extensions/glass-model-selector'

// ==================== 38. Message Bubble & Turn Notice ====================
export {
  GlassMessageBubble,
  GlassMessageBubble as MessageBubble,
  GlassMessageNotice,
  GlassMessageNotice as MessageNotice,
  type GlassMessageBubbleProps,
  type GlassMessageBubbleProps as MessageBubbleProps,
  type GlassMessageNoticeProps,
  type GlassMessageNoticeProps as MessageNoticeProps,
  type GlassMessageNoticeSeverity,
  type GlassMessageRole,
  type GlassMessageStatus,
  type GlassMessageSurface,
} from './extensions/glass-message-bubble'

// ==================== 39. Tool Call & Thinking Disclosure ====================
export {
  GlassThinkingBlock,
  GlassThinkingBlock as ThinkingBlock,
  GlassToolCall,
  GlassToolCall as ToolCall,
  GlassToolCallCode,
  GlassToolCallCode as ToolCallCode,
  GlassToolCallFields,
  GlassToolCallFields as ToolCallFields,
  GlassToolCallMeta,
  GlassToolCallMeta as ToolCallMeta,
  GlassToolCallSection,
  GlassToolCallSection as ToolCallSection,
  type GlassThinkingBlockProps,
  type GlassThinkingBlockProps as ThinkingBlockProps,
  type GlassToolCallBadge,
  type GlassToolCallBadgeTone,
  type GlassToolCallCodeProps,
  type GlassToolCallField,
  type GlassToolCallFieldsProps,
  type GlassToolCallMetaProps,
  type GlassToolCallProps,
  type GlassToolCallProps as ToolCallProps,
  type GlassToolCallSectionProps,
  type GlassToolCallStatus,
} from './extensions/glass-tool-call'

// ==================== 40. Context Menu ====================
export {
  GlassContextMenu,
  GlassContextMenu as ContextMenu,
  type GlassContextMenuItem,
  type GlassContextMenuProps,
  type GlassContextMenuProps as ContextMenuProps,
} from './extensions/glass-context-menu'

// ==================== 41. Sidebar Navigation Menu ====================
export {
  GlassNavMenu,
  GlassNavMenu as NavMenu,
  type GlassNavMenuItem,
  type GlassNavMenuProps,
  type GlassNavMenuProps as NavMenuProps,
} from './extensions/glass-nav-menu'

// ==================== 42. Companion Form & Panel Suite ====================
export {
  GlassField,
  GlassField as FormField,
  GlassForm,
  GlassForm as Form,
  GlassFormRow,
  GlassFormRow as FormRow,
  GlassFormSection,
  GlassFormSection as FormSection,
  GlassPanel,
  GlassPanel as Panel,
  useGlassFormSurface,
  type GlassFieldProps,
  type GlassFieldProps as FormFieldProps,
  type GlassFormProps,
  type GlassFormProps as FormProps,
  type GlassFormRowProps,
  type GlassFormRowProps as FormRowProps,
  type GlassFormSectionProps,
  type GlassFormSectionProps as FormSectionProps,
  type GlassFormSurface,
  type GlassPanelProps,
  type GlassPanelProps as PanelProps,
} from './extensions/glass-form'
