import { useRef, useState } from 'react'
import {
  Field,
  FieldDescription,
  FieldLabel,
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
  GlassButton,
  GlassCarousel,
  GlassCarouselControls,
  GlassCarouselItem,
  GlassCarouselSlides,
  GlassDateReel,
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
  GlassDialogTrigger,
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
  GlassInput,
  GlassInputError,
  GlassMenu,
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
  GlassNumberRoll,
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
  GlassSearch,
  GlassTextSwap,
  Icon,
  sweepFrom,
  sweepPage,
  toast,
  type GlassSearchLayer,
} from 'my-liquid-glass-ui'
import { SectionCard } from './PartOne'

const SEARCH_LAYERS: GlassSearchLayer[] = [
  {
    value: 'apps',
    label: 'Apps',
    icon: <Icon name="sparkle" />,
    items: [
      { value: 'notes', label: 'Notes', description: 'Quick thoughts & markdown' },
      { value: 'terminal', label: 'Terminal', description: 'Integrated zsh workspace' },
      { value: 'settings', label: 'System Settings', description: 'Appearance & permissions' },
    ],
  },
  {
    value: 'files',
    label: 'Files',
    icon: <Icon name="search" />,
    items: [
      { value: 'engine', label: 'engine.ts', description: 'src/liquid-glass/engine.ts' },
      { value: 'provider', label: 'GlassProvider.tsx', description: 'src/provider/GlassProvider.tsx' },
    ],
  },
  {
    value: 'remote',
    label: 'Cloud',
    icon: <Icon name="bell" />,
    search: async (q) => {
      await new Promise(r => window.setTimeout(r, 260))
      if (!q.trim()) return []
      return [
        {
          value: `cloud-${q}`,
          label: `Deploy "${q}" to Edge`,
          description: 'Async layer result',
        },
      ]
    },
  },
]

const CAROUSEL_CARDS = [
  { title: 'Optical Bezel', tag: 'SDF Normals', bg: 'from-blue-600 to-indigo-700' },
  { title: '7-Tap Dispersion', tag: 'Spectral Split', bg: 'from-fuchsia-600 to-rose-600' },
  { title: 'Liquid Droplets', tag: 'Polynomial smin', bg: 'from-emerald-600 to-teal-700' },
  { title: 'Golden Frost', tag: '32-Tap Spiral', bg: 'from-amber-500 to-orange-600' },
]

function periodLabel24(hhmm: string): string {
  const hour = Number(hhmm.split(':')[0] ?? 0)
  if (hour < 6) return 'Late Night'
  if (hour < 12) return 'Morning'
  if (hour < 18) return 'Afternoon'
  return 'Evening'
}

function formatDateParts(isoDate: string): { weekday: string; month: string; day: string; year: string } {
  const [y, m, d] = isoDate.split('-').map(Number)
  const dt = new Date(Date.UTC(y || 2026, (m || 1) - 1, d || 1))
  const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'UTC' }).format(dt)
  const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }).format(dt)
  return {
    weekday,
    month,
    day: String(d || 1).padStart(2, '0'),
    year: String(y || 2026),
  }
}

function formatDateTime12(isoDateTime: string): {
  weekdayShort: string
  monthDay: string
  clock12: string
  ampm: string
} {
  const [datePart = '2026-12-11', timePart = '09:30'] = isoDateTime.split('T')
  const [y, m, d] = datePart.split('-').map(Number)
  const [hh, mm] = timePart.split(':').map(Number)
  const dt = new Date(Date.UTC(y || 2026, (m || 1) - 1, d || 1))
  const weekdayShort = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' }).format(dt)
  const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }).format(dt)
  const h12 = (hh ?? 0) % 12 || 12
  const ampm = (hh ?? 0) >= 12 ? 'PM' : 'AM'
  return {
    weekdayShort: `${weekdayShort}, ${month}`,
    monthDay: String(d || 1).padStart(2, '0'),
    clock12: `${String(h12).padStart(2, '0')}:${String(mm ?? 0).padStart(2, '0')}`,
    ampm,
  }
}

export function PartTwoSections({
  isDark,
  shouldShow,
  onToggleTheme,
}: {
  readonly isDark: boolean
  readonly shouldShow: (id: string) => boolean
  readonly onToggleTheme: () => void
}) {
  const [pinned, setPinned] = useState(true)
  const [sortBy, setSortBy] = useState('updated')
  const [emailInput, setEmailInput] = useState('luna@mydsh.dev')
  const [requiredVal, setRequiredVal] = useState('')
  const [timeVal, setTimeVal] = useState('23:21')
  const [dateVal, setDateVal] = useState('2026-12-11')
  const [dateTimeVal, setDateTimeVal] = useState('2026-12-11T09:30')
  const [sweepCount, setSweepCount] = useState(1)
  const [carouselVertical, setCarouselVertical] = useState(false)

  const ringBtnRef = useRef<HTMLSpanElement>(null)
  const topBtnRef = useRef<HTMLSpanElement>(null)

  const dateInfo = formatDateParts(dateVal)
  const dtInfo = formatDateTime12(dateTimeVal)

  return (
    <>
      {/* 12. Dropdown Menu */}
      {shouldShow('dropdown-menu') && (
        <SectionCard
          id="dropdown-menu"
          number="12"
          title="Dropdown Menu"
          subtitle="Liquid neck stretch (default) vs morphing over trigger (over='center' and over='edge') + destructive actions."
          isDark={isDark}
        >
          <div className="flex flex-wrap items-center justify-center gap-4 py-4">
            <GlassDropdownMenu>
              <GlassDropdownMenuTrigger>Neck Stretch (Default)</GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent>
                <GlassDropdownMenuItem onSelect={() => toast('Renamed item')}>
                  Rename
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem onSelect={() => toast('Duplicated item')}>
                  Duplicate
                </GlassDropdownMenuItem>
                <GlassDropdownMenuSeparator />
                <GlassDropdownMenuItem destructive onSelect={() => toast('Deleted item')}>
                  Delete
                </GlassDropdownMenuItem>
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>

            <GlassDropdownMenu over="center">
              <GlassDropdownMenuTrigger>Morph Center</GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent>
                <GlassDropdownMenuItem onSelect={() => toast('Copied link')}>
                  Copy link
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem onSelect={() => toast('Exported JSON')}>
                  Export JSON
                </GlassDropdownMenuItem>
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>

            <GlassDropdownMenu over="edge" from="bottom">
              <GlassDropdownMenuTrigger>Morph Edge</GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent>
                <GlassDropdownMenuItem onSelect={() => toast('Moved to top')}>
                  Move to top
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem onSelect={() => toast('Archived')}>
                  Archive
                </GlassDropdownMenuItem>
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </div>
        </SectionCard>
      )}

      {/* 13. Popover */}
      {shouldShow('popover') && (
        <SectionCard
          id="popover"
          number="13"
          title="Popover"
          subtitle="Trigger unfolds directly into a frosted popover card: over='center' vs over='edge'."
          isDark={isDark}
        >
          <div className="flex flex-wrap items-center justify-center gap-4 py-4">
            <GlassPopover>
              <GlassPopoverTrigger>Unfold Center Popover</GlassPopoverTrigger>
              <GlassPopoverContent over="center" className="w-72">
                <GlassPopoverTitle>Shared WebGL2 Context</GlassPopoverTitle>
                <GlassPopoverDescription>
                  The button lets go of its label and unfolds its own glass body into this surface.
                </GlassPopoverDescription>
                <div className="mt-3 flex justify-end">
                  <GlassPopoverClose variant="solid">Got it</GlassPopoverClose>
                </div>
              </GlassPopoverContent>
            </GlassPopover>

            <GlassPopover from="top">
              <GlassPopoverTrigger>Grow From Edge</GlassPopoverTrigger>
              <GlassPopoverContent over="edge" className="w-72">
                <GlassPopoverTitle>Edge Morphing</GlassPopoverTitle>
                <GlassPopoverDescription>
                  Grows outward from the trigger edge with spring overshoot.
                </GlassPopoverDescription>
              </GlassPopoverContent>
            </GlassPopover>
          </div>
        </SectionCard>
      )}

      {/* 14. Menu */}
      {shouldShow('menu') && (
        <SectionCard
          id="menu"
          number="14"
          title="Menu"
          subtitle="Full desktop menu with Group/Label, CheckboxItem, RadioGroup, nested Submenu & keyboard Shortcuts."
          isDark={isDark}
        >
          <div className="flex items-center justify-center py-4">
            <GlassMenu>
              <GlassMenuTrigger>Workspace Menu ▾</GlassMenuTrigger>
              <GlassMenuContent>
                <GlassMenuGroup>
                  <GlassMenuLabel>Session</GlassMenuLabel>
                  <GlassMenuItem onSelect={() => toast('Saved session')}>
                    Save snapshot
                    <GlassMenuShortcut>⌘S</GlassMenuShortcut>
                  </GlassMenuItem>
                  <GlassMenuCheckboxItem
                    value="pinned"
                    checked={pinned}
                    onCheckedChange={setPinned}
                  >
                    Pin to topbar
                  </GlassMenuCheckboxItem>
                </GlassMenuGroup>

                <GlassMenuSeparator />

                <GlassMenuGroup>
                  <GlassMenuLabel>Sort order</GlassMenuLabel>
                  <GlassMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
                    <GlassMenuRadioItem value="updated">Last updated</GlassMenuRadioItem>
                    <GlassMenuRadioItem value="name">Alphabetical</GlassMenuRadioItem>
                  </GlassMenuRadioGroup>
                </GlassMenuGroup>

                <GlassMenuSeparator />

                <GlassMenuSub>
                  <GlassMenuSubTrigger>Move to folder</GlassMenuSubTrigger>
                  <GlassMenuSubContent>
                    <GlassMenuItem onSelect={() => toast('Moved to Core')}>Core UI</GlassMenuItem>
                    <GlassMenuItem onSelect={() => toast('Moved to Experiments')}>
                      Experiments
                    </GlassMenuItem>
                  </GlassMenuSubContent>
                </GlassMenuSub>

                <GlassMenuItem destructive onSelect={() => toast('Cleared cache')}>
                  Clear cache
                </GlassMenuItem>
              </GlassMenuContent>
            </GlassMenu>
          </div>
        </SectionCard>
      )}

      {/* 15. Search */}
      {shouldShow('search') && (
        <SectionCard
          id="search"
          number="15"
          title="Search"
          subtitle="Hover or focus the empty search bar for 0.8s to watch layer droplets bud off; type 'no' or 'en' for inline completion."
          isDark={isDark}
        >
          <div className="flex min-h-44 flex-col items-center justify-start pt-4">
            <GlassSearch
              label="Global Search"
              placeholder="Hover to bud droplets, or type 'notes'…"
              layers={SEARCH_LAYERS}
              layersAfter={800}
              className="w-full max-w-md"
              onAction={(item, layer) =>
                toast.success(`Opened ${item.label}`, { description: `Layer: ${layer.label}` })
              }
            />
          </div>
        </SectionCard>
      )}

      {/* 16. Input */}
      {shouldShow('input') && (
        <SectionCard
          id="input"
          number="16"
          title="Input"
          subtitle="Clear button pinches off as a separate droplet when typed; start/end slots & validation shake with GlassInputError."
          isDark={isDark}
        >
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 py-3 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <GlassInput
                aria-label="Email"
                placeholder="Type to pinch off clear droplet…"
                value={emailInput}
                onValueChange={setEmailInput}
              />
              <GlassInput
                size="lg"
                aria-label="Domain"
                start={<span className="text-xs opacity-55">https://</span>}
                end={<span className="text-xs opacity-55">.dev</span>}
                defaultValue="mydsh"
              />
            </div>

            <form
              onSubmit={e => {
                e.preventDefault()
                toast.success('Valid form submitted!')
              }}
              className="flex flex-col gap-3"
            >
              <Field>
                <FieldLabel className="mb-1 block text-xs font-medium opacity-75">
                  Required API Key (submit empty to test shake)
                </FieldLabel>
                <GlassInput
                  required
                  placeholder="sk-..."
                  value={requiredVal}
                  onValueChange={setRequiredVal}
                />
                <GlassInputError match="valueMissing">
                  Please enter an API key before submitting.
                </GlassInputError>
                <FieldDescription className="mt-1 text-xs opacity-50">
                  Leave empty and click Verify to trigger INPUT_SHAKE.
                </FieldDescription>
              </Field>
              <div>
                <GlassButton type="submit" size="sm" material="tinted" className="bg-[#0066FF] text-white">
                  Verify Field
                </GlassButton>
              </div>
            </form>
          </div>
        </SectionCard>
      )}

      {/* 17. Dialog */}
      {shouldShow('dialog') && (
        <SectionCard
          id="dialog"
          number="17"
          title="Dialog"
          subtitle="Apple HIG centered glass dialog pane & strict Alert confirmation dialog (outside click locked)."
          isDark={isDark}
        >
          <div className="flex flex-wrap items-center justify-center gap-4 py-4">
            <GlassDialog>
              <GlassDialogTrigger material="tinted" className="bg-[#0066FF] text-white">
                Open Modal Dialog
              </GlassDialogTrigger>
              <GlassDialogContent>
                <GlassDialogIcon>
                  <Icon name="sparkle" size={22} />
                </GlassDialogIcon>
                <GlassDialogTitle>Enable Liquid Glass Engine</GlassDialogTitle>
                <GlassDialogDescription>
                  Every control shares a single WebGL2 context and freezes completely when springs
                  come to rest.
                </GlassDialogDescription>
                <GlassDialogFooter>
                  <GlassDialogClose>Cancel</GlassDialogClose>
                  <GlassDialogClose
                    variant="solid"
                    onClick={() => toast.success('Engine preferences saved')}
                  >
                    Save
                  </GlassDialogClose>
                </GlassDialogFooter>
              </GlassDialogContent>
            </GlassDialog>

            <GlassDialog alert>
              <GlassDialogTrigger material="tinted" className="bg-rose-600 text-white">
                Open Alert Confirm
              </GlassDialogTrigger>
              <GlassDialogContent>
                <GlassDialogTitle>Delete archived session?</GlassDialogTitle>
                <GlassDialogDescription>
                  This action permanently removes local logs and cannot be undone.
                </GlassDialogDescription>
                <GlassDialogFooter>
                  <GlassDialogClose>Cancel</GlassDialogClose>
                  <GlassDialogClose
                    variant="destructive"
                    onClick={() => toast('Archived session deleted')}
                  >
                    Delete
                  </GlassDialogClose>
                </GlassDialogFooter>
              </GlassDialogContent>
            </GlassDialog>
          </div>
        </SectionCard>
      )}

      {/* 18. Accordion */}
      {shouldShow('accordion') && (
        <SectionCard
          id="accordion"
          number="18"
          title="Accordion"
          subtitle="Both official variants: morphing Pills with floating Prev/Next/Close glass discs, and bouncy parting Tiles."
          isDark={isDark}
          backdrop
        >
          <div className="grid grid-cols-1 gap-8 py-3 md:grid-cols-2">
            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider opacity-60">
                Variant 1 · Pills Morphing Into Cards
              </div>
              <GlassAccordion variant="pills">
                <div className="mb-2 flex items-center gap-2">
                  <GlassAccordionPrevious />
                  <GlassAccordionNext />
                  <GlassAccordionClose />
                </div>
                <GlassAccordionList>
                  <GlassAccordionItem value="refraction">
                    <GlassAccordionTrigger>Bezel Refraction</GlassAccordionTrigger>
                    <GlassAccordionContent>
                      <div className="font-semibold">3D Superellipse Normals</div>
                      <p className="opacity-75">
                        Bends the backdrop inward along the bevel profile and splits RGB across 7
                        continuous spectral taps.
                      </p>
                    </GlassAccordionContent>
                  </GlassAccordionItem>
                  <GlassAccordionItem value="idle">
                    <GlassAccordionTrigger>Zero Idle Cost</GlassAccordionTrigger>
                    <GlassAccordionContent>
                      <div className="font-semibold">Demand-Driven Loop</div>
                      <p className="opacity-75">
                        Once every spring settles, requestAnimationFrame stops completely—0% GPU use
                        at rest.
                      </p>
                    </GlassAccordionContent>
                  </GlassAccordionItem>
                </GlassAccordionList>
              </GlassAccordion>
            </div>

            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider opacity-60">
                Variant 2 · Parting Glass Tiles
              </div>
              <GlassAccordion variant="tiles" defaultValue={['q1']}>
                <GlassAccordionItem value="q1">
                  <GlassAccordionTrigger>Does host app need Tailwind?</GlassAccordionTrigger>
                  <GlassAccordionContent>
                    No. All utility classes are precompiled into dist/style.css without global
                    Preflight resets.
                  </GlassAccordionContent>
                </GlassAccordionItem>
                <GlassAccordionItem value="q2">
                  <GlassAccordionTrigger>What happens without WebGL2?</GlassAccordionTrigger>
                  <GlassAccordionContent>
                    Every component keeps its crisp frosted CSS fallback look automatically.
                  </GlassAccordionContent>
                </GlassAccordionItem>
              </GlassAccordion>
            </div>
          </div>
        </SectionCard>
      )}

      {/* 19. Toast */}
      {shouldShow('toast') && (
        <SectionCard
          id="toast"
          number="19"
          title="Toast"
          subtitle="Page leans in & ripples on arrival; pile stacks up and expands on click with Show less / Clear glass buttons."
          isDark={isDark}
        >
          <div className="flex flex-wrap items-center justify-center gap-3 py-4">
            <GlassButton onClick={() => toast('Build queued in background')}>
              Info Toast
            </GlassButton>
            <GlassButton
              material="tinted"
              className="bg-emerald-600 text-white"
              onClick={() =>
                toast.success('Changes saved', {
                  description: 'Friday at 23:21 · Click stacked toasts to expand pile.',
                })
              }
            >
              Success + Description
            </GlassButton>
            <GlassButton
              onClick={() =>
                toast('Session archived', {
                  action: { label: 'Undo', onAction: () => toast('Restored session') },
                })
              }
            >
              Toast with Action
            </GlassButton>
            <GlassButton
              material="tinted"
              className="bg-[#0066FF] text-white"
              onClick={() =>
                toast.promise(new Promise(r => window.setTimeout(r, 1100)), {
                  loading: 'Compiling shaders…',
                  success: 'WebGL2 bundle ready',
                  error: 'Build failed',
                })
              }
            >
              Promise Toast
            </GlassButton>
          </div>
        </SectionCard>
      )}

      {/* 20. Date Reel */}
      {shouldShow('date-reel') && (
        <SectionCard
          id="date-reel"
          number="20"
          title="Date Reel"
          subtitle="All 3 official modes paired with synchronized rolling header readouts & quick preset time jumps."
          isDark={isDark}
        >
          <div className="grid grid-cols-1 items-start gap-6 py-3 xl:grid-cols-3">
            {/* Mode 1: 24h Time Drum */}
            <div
              className={`flex flex-col items-center gap-3 rounded-2xl border p-5 ${
                isDark ? 'border-white/[0.06] bg-white/[0.02]' : 'border-black/[0.06] bg-black/[0.015]'
              }`}
            >
              <div className="text-center">
                <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase opacity-55">
                  <span>Alarm</span>
                  <span>·</span>
                  <GlassTextSwap text={periodLabel24(timeVal)} className="text-sky-400" />
                </div>
                <div className="mt-1 text-3xl font-bold tracking-tight tabular-nums">
                  <GlassNumberRoll value={timeVal} />
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-1.5">
                {(['07:30', '12:00', '18:45', '23:21'] as const).map(preset => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setTimeVal(preset)}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-colors ${
                      timeVal === preset
                        ? 'bg-[#0066FF] text-white'
                        : isDark
                          ? 'bg-white/8 text-neutral-300 hover:bg-white/14'
                          : 'bg-black/6 text-neutral-700 hover:bg-black/10'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <GlassDateReel
                aria-label="Wake time"
                mode="time"
                hourCycle={24}
                value={timeVal}
                onValueChange={v => v && setTimeVal(v)}
              />
            </div>

            {/* Mode 2: Date Wheel */}
            <div
              className={`flex flex-col items-center gap-3 rounded-2xl border p-5 ${
                isDark ? 'border-white/[0.06] bg-white/[0.02]' : 'border-black/[0.06] bg-black/[0.015]'
              }`}
            >
              <div className="text-center">
                <div className="text-[11px] font-semibold tracking-wider text-purple-400 uppercase">
                  <GlassTextSwap text={dateInfo.weekday} />
                </div>
                <div className="mt-1 flex items-baseline justify-center gap-1.5 text-2xl font-bold tracking-tight">
                  <GlassTextSwap text={dateInfo.month} />
                  <GlassNumberRoll value={dateInfo.day} />
                  <span className="opacity-40">,</span>
                  <GlassNumberRoll value={dateInfo.year} className="opacity-80" />
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-1.5">
                {(
                  [
                    { label: 'Today', val: '2026-12-11' },
                    { label: 'Next Mon', val: '2026-12-14' },
                    { label: 'New Year', val: '2027-01-01' },
                  ] as const
                ).map(p => (
                  <button
                    key={p.val}
                    type="button"
                    onClick={() => setDateVal(p.val)}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                      dateVal === p.val
                        ? 'bg-purple-600 text-white'
                        : isDark
                          ? 'bg-white/8 text-neutral-300 hover:bg-white/14'
                          : 'bg-black/6 text-neutral-700 hover:bg-black/10'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <GlassDateReel
                aria-label="Release date"
                mode="date"
                value={dateVal}
                onValueChange={v => v && setDateVal(v)}
              />
            </div>

            {/* Mode 3: Full DateTime 12h Picker */}
            <div
              className={`flex flex-col items-center gap-3 rounded-2xl border p-5 ${
                isDark ? 'border-white/[0.06] bg-white/[0.02]' : 'border-black/[0.06] bg-black/[0.015]'
              }`}
            >
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-[11px] font-semibold tracking-wider text-emerald-400 uppercase">
                  <GlassTextSwap text={dtInfo.weekdayShort} />
                  <GlassNumberRoll value={dtInfo.monthDay} />
                </div>
                <div className="mt-1 flex items-baseline justify-center gap-1.5 text-3xl font-bold tracking-tight tabular-nums">
                  <GlassNumberRoll value={dtInfo.clock12} />
                  <GlassTextSwap text={dtInfo.ampm} className="text-base font-semibold opacity-65" />
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-1.5">
                {(
                  [
                    { label: '9:30 AM', val: '2026-12-11T09:30' },
                    { label: '2:15 PM', val: '2026-12-14T14:15' },
                    { label: '8:45 PM', val: '2026-12-18T20:45' },
                  ] as const
                ).map(p => (
                  <button
                    key={p.val}
                    type="button"
                    onClick={() => setDateTimeVal(p.val)}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                      dateTimeVal === p.val
                        ? 'bg-emerald-600 text-white'
                        : isDark
                          ? 'bg-white/8 text-neutral-300 hover:bg-white/14'
                          : 'bg-black/6 text-neutral-700 hover:bg-black/10'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <GlassDateReel
                aria-label="Schedule at"
                mode="datetime"
                hourCycle={12}
                minuteStep={5}
                value={dateTimeVal}
                onValueChange={v => v && setDateTimeVal(v)}
              />
            </div>
          </div>
        </SectionCard>
      )}

      {/* 21. Sweep */}
      {shouldShow('sweep') && (
        <SectionCard
          id="sweep"
          number="21"
          title="Sweep"
          subtitle="Full-screen WebGL2 distortion wave & colour band transition (sweepPage): Center Ring & Top Wave."
          isDark={isDark}
        >
          <div className="flex flex-col items-center justify-center gap-5 py-4">
            <div className="flex items-center gap-1.5 text-sm opacity-75">
              <span>Current Sweep Scene Revision:</span>
              <strong className="font-mono">
                #<GlassNumberRoll value={sweepCount} />
              </strong>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <span ref={ringBtnRef} className="inline-flex">
                <GlassButton
                  material="tinted"
                  className="bg-[#0066FF] text-white"
                  onClick={() => {
                    const el = ringBtnRef.current?.firstElementChild ?? ringBtnRef.current
                    if (!el) return
                    const played = sweepPage({
                      ...sweepFrom(el, 'center'),
                      work: new Promise(r => window.setTimeout(r, 400)),
                      change: () => setSweepCount(c => c + 1),
                    })
                    if (!played) setSweepCount(c => c + 1)
                  }}
                >
                  Sweep Ring (from=&quot;center&quot;)
                </GlassButton>
              </span>

              <span ref={topBtnRef} className="inline-flex">
                <GlassButton
                  material="tinted"
                  className="bg-purple-600 text-white"
                  onClick={() => {
                    const el = topBtnRef.current?.firstElementChild ?? topBtnRef.current
                    if (!el) return
                    const played = sweepPage({
                      ...sweepFrom(el, 'top'),
                      colors: ['#18c8ff', '#2f6bff', '#7c3aed', '#f472b6'],
                      work: new Promise(r => window.setTimeout(r, 350)),
                      change: () => onToggleTheme(),
                    })
                    if (!played) onToggleTheme()
                  }}
                >
                  Sweep Wave &amp; Toggle Theme
                </GlassButton>
              </span>
            </div>
          </div>
        </SectionCard>
      )}

      {/* 22. Carousel */}
      {shouldShow('carousel') && (
        <SectionCard
          id="carousel"
          number="22"
          title="Carousel"
          subtitle="WebGL2 bent-glass edges (bend), progressive blur fade, budding Play droplet (interval), horizontal & vertical."
          isDark={isDark}
        >
          <div className="mb-4 flex justify-end">
            <GlassButton
              size="sm"
              onClick={() => setCarouselVertical(v => !v)}
            >
              Orientation: {carouselVertical ? 'Vertical' : 'Horizontal'}
            </GlassButton>
          </div>

          <GlassCarousel
            key={carouselVertical ? 'v' : 'h'}
            aria-label="Optical features"
            orientation={carouselVertical ? 'vertical' : 'horizontal'}
            height="22rem"
            interval={3600}
            defaultPlaying
            loop
          >
            <GlassCarouselSlides bend fade>
              {CAROUSEL_CARDS.map((card, index) => (
                <GlassCarouselItem key={card.title}>
                  <div
                    className={`flex h-48 flex-col justify-between rounded-2xl bg-gradient-to-br p-6 text-white shadow-lg ${card.bg}`}
                  >
                    <span className="w-fit rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-xs">
                      0{index + 1} · {card.tag}
                    </span>
                    <div className="text-2xl font-bold tracking-tight">{card.title}</div>
                  </div>
                </GlassCarouselItem>
              ))}
            </GlassCarouselSlides>
            <GlassCarouselControls />
          </GlassCarousel>
        </SectionCard>
      )}
    </>
  )
}
