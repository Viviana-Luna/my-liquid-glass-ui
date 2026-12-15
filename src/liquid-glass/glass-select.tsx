'use client'

// GlassSelect — a select whose list is one body of liquid glass with its trigger: it swells out
// of the whole button, holds on by a neck that thins and snaps, and closes by the same motion
// played backwards (GlassPopup, `glass-popup.tsx`).
//
//   <GlassSelect label="Role" placeholder="Pick a role" options={[{ value: 'admin', label: 'Admin' }]} />
//
// UI SDK owns the behaviour (keyboard, typeahead, focus, the top layer, positioning, ARIA); the
// kit's engine owns the material. Needs @ui-sdk/core and @ui-sdk/react.
// Without WebGL2 it is a plain frosted list.

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectLabel,
  SelectList,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select'
import type { CSSProperties, ReactNode } from 'react'

import type { GlassTempo } from './engine'
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from './glass-popup'
import { useGlassFormSurface, type GlassFormSurface } from '../extensions/glass-form'

export type GlassSelectSize = 'sm' | 'md' | 'lg'

export type GlassSelectOption = {
  value: string
  label: ReactNode
  group?: string
  disabled?: boolean
}

export type GlassSelectProps = {
  /** 表面材质：位于 `<GlassForm>` 内时默认 `'field'`（克制内凹磨砂槽 + 磨砂浮层菜单），独立使用默认 `'glass'`。 */
  surface?: GlassFormSurface
  label?: ReactNode
  'aria-label'?: string
  options: readonly GlassSelectOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  placeholder?: string
  disabled?: boolean
  name?: string
  size?: GlassSelectSize
  /** `quick`: it opens in 250 ms and shuts in 200 (Emil Kowalski's timings for a list that opens), the same motion played faster. Default: the page's tempo (`setGlassTempo`), else `default`, the time it was made with. */
  tempo?: GlassTempo
  className?: string
  triggerClassName?: string
  contentClassName?: string
}

const TRIGGER_SIZES: Record<GlassSelectSize, string> = {
  sm: 'h-8 rounded-xl pr-3 pl-3.5 text-[13px]',
  md: 'h-10 rounded-2xl pr-3.5 pl-4 text-sm',
  lg: 'h-12 rounded-full pr-4 pl-5 text-[15px]',
}

const ITEM_SIZES: Record<GlassSelectSize, string> = {
  sm: 'h-8 rounded-xl px-3 text-[13px]',
  md: 'h-9 rounded-xl px-3 text-sm',
  lg: 'h-10 rounded-2xl px-3.5 text-[15px]',
}

const FIELD_TRIGGER_SIZES: Record<GlassSelectSize, string> = {
  sm: 'h-8 rounded-[10px] px-2.5 text-[13px]',
  md: 'h-9 rounded-[10px] px-3 text-[13.5px]',
  lg: 'h-11 rounded-[10px] px-3.5 text-sm',
}

export function GlassSelect({
  surface,
  label,
  'aria-label': ariaLabel,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  disabled,
  name,
  size = 'lg',
  tempo,
  className = '',
  triggerClassName = '',
  contentClassName = '',
}: GlassSelectProps) {
  const formSurface = useGlassFormSurface()
  const effectiveSurface = surface ?? formSurface
  const isField = effectiveSurface === 'field'
  const popup = useGlassPopup({ matchWidth: true, tempo })
  const controlled = value !== undefined ? { value } : {}
  const initial = defaultValue !== undefined ? { defaultValue } : {}
  const hasWidth = /(^|\s)!?w-/.test(className)

  // 将连续相同 `group` 的选项聚合成语义分组，同时保留原始顺序。
  const blocks: Array<
    | { kind: 'single'; option: GlassSelectOption; index: number }
    | { kind: 'group'; title: string; options: Array<{ option: GlassSelectOption; index: number }> }
  > = []
  options.forEach((option, index) => {
    if (option.group === undefined) {
      blocks.push({ kind: 'single', option, index })
      return
    }
    const prev = blocks.at(-1)
    if (prev && prev.kind === 'group' && prev.title === option.group) {
      prev.options.push({ option, index })
    } else {
      blocks.push({ kind: 'group', title: option.group, options: [{ option, index }] })
    }
  })

  const renderItem = (o: GlassSelectOption, i: number) => (
    <SelectItem
      key={o.value}
      value={o.value}
      disabled={o.disabled}
      style={{ '--glass-i': i } as CSSProperties}
      className={`relative flex cursor-pointer items-center font-medium outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-black/8 data-[selected]:font-semibold dark:data-[highlighted]:bg-white/12 ${ITEM_SIZES[size]}`}
    >
      {o.label}
    </SelectItem>
  )

  return (
    <Select
      {...controlled}
      {...initial}
      onValueChange={(next: unknown) => onValueChange?.((next as string | null) ?? null)}
      placeholder={placeholder}
      disabled={disabled}
      name={name}
    >
      <div className={`flex ${hasWidth ? '' : 'w-64'} flex-col ${isField ? 'gap-1.5' : 'gap-2'} ${className}`}>
        {label !== undefined && label !== null && label !== '' && (
          <SelectLabel
            className={
              isField
                ? 'text-[12px] font-medium text-neutral-600 dark:text-neutral-300'
                : 'text-sm font-medium text-neutral-900 dark:text-white'
            }
          >
            {label}
          </SelectLabel>
        )}
        <SelectTrigger
          {...(isField ? {} : { 'data-glass-host': '' })}
          aria-label={ariaLabel}
          className={
            isField
              ? `flex w-full cursor-pointer items-center justify-between gap-2 border border-black/[0.09] bg-white/75 font-normal text-neutral-900 shadow-[inset_0_1px_2px_rgba(15,23,42,0.035)] transition-[border-color,background-color,box-shadow] outline-none select-none hover:border-black/[0.16] focus-visible:border-[#007AFF]/65 focus-visible:ring-[3px] focus-visible:ring-[#007AFF]/15 disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/[0.10] dark:bg-white/[0.06] dark:text-neutral-100 dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.20)] dark:hover:border-white/[0.18] dark:focus-visible:border-[#409CFF]/70 dark:focus-visible:ring-[3px] dark:focus-visible:ring-[#409CFF]/20 ${FIELD_TRIGGER_SIZES[size]} ${triggerClassName}`
              : `flex w-full cursor-pointer items-center justify-between gap-2 border border-black/10 bg-white/60 font-medium text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${TRIGGER_SIZES[size]} ${triggerClassName}`
          }
        >
          {!isField && <GlassPopupAnchor popup={popup} />}
          <SelectValue className="min-w-0 truncate" />
          <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 opacity-55">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </SelectTrigger>
      </div>
      <SelectContent
        {...(isField
          ? { 'data-glass-field-popup': '' }
          : { 'data-glass-popup': '', 'data-glass-skip': '' })}
        sideOffset={isField ? 6 : size === 'sm' ? 8 : 12}
        className={
          isField
            ? `z-[1000] w-(--anchor-width) min-w-[160px] rounded-2xl border border-black/[0.09] bg-white/90 p-1.5 text-neutral-900 shadow-[0_14px_38px_-10px_rgba(15,23,42,0.20),0_2px_8px_rgba(15,23,42,0.06)] backdrop-blur-2xl backdrop-saturate-150 outline-none dark:border-white/[0.12] dark:bg-[#1a1f28]/92 dark:text-neutral-100 dark:shadow-[0_18px_46px_-10px_rgba(0,0,0,0.68)] ${contentClassName}`
            : `rounded-3xl p-1.5 text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${contentClassName}`
        }
      >
        {!isField && <GlassPopupSurface popup={popup} />}
        <SelectList className="max-h-72 overflow-y-auto rounded-[18px] outline-none">
          {blocks.map((block, blockIdx) =>
            block.kind === 'single' ? (
              renderItem(block.option, block.index)
            ) : (
              <SelectGroup key={`${block.title}-${String(blockIdx)}`} className={blockIdx > 0 ? 'mt-1 pt-1 border-t border-current/8' : ''}>
                <SelectGroupLabel className="px-3 py-1 text-[11px] font-semibold tracking-wide text-neutral-500 uppercase select-none dark:text-neutral-400">
                  {block.title}
                </SelectGroupLabel>
                {block.options.map(entry => renderItem(entry.option, entry.index))}
              </SelectGroup>
            ),
          )}
        </SelectList>
      </SelectContent>
    </Select>
  )
}

export default GlassSelect
