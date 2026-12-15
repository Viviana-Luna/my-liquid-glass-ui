import { useMemo, useState } from 'react'
import {
  GlassEmpty,
  GlassButton,
  GlassInput,
  GlassProvider,
  GlassTabs,
  GlassToaster,
  type GlassTempo,
  type ThemeMode,
} from 'my-liquid-glass-ui'
import { PartOneSections } from './sections/PartOne'
import { PartTwoSections } from './sections/PartTwo'
import { PartThreeSections } from './sections/PartThree'

type NavItem = {
  readonly id: string
  readonly label: string
  readonly group: 'official' | 'extended'
  readonly keywords: string
  readonly badge?: string
}

const COMPONENT_ITEMS: readonly NavItem[] = [
  // Official 22 Core Optical Controls
  { id: 'button', label: '01. Button', group: 'official', keywords: 'press capsule clear tinted' },
  { id: 'action-button', label: '02. Action Button', group: 'official', keywords: 'async deploy droplet merge' },
  { id: 'tabs', label: '03. Tabs', group: 'official', keywords: 'segmented lens odometer roll' },
  { id: 'badge', label: '04. Badge', group: 'official', keywords: 'marquee status pill' },
  { id: 'slide-to-confirm', label: '05. Slide to Confirm', group: 'official', keywords: 'alarm snooze time drag' },
  { id: 'card', label: '06. Card', group: 'official', keywords: 'surface frosted clear lens' },
  { id: 'slider', label: '07. Slider', group: 'official', keywords: 'range volume track' },
  { id: 'switch', label: '08. Switch', group: 'official', keywords: 'toggle ios knob' },
  { id: 'checkbox', label: '09. Checkbox', group: 'official', keywords: 'tick check circle' },
  { id: 'select', label: '10. Select', group: 'official', keywords: 'picker option stretch' },
  { id: 'button-group', label: '11. Button Group', group: 'official', keywords: 'toolbar reveal segmented' },
  { id: 'dropdown-menu', label: '12. Dropdown Menu', group: 'official', keywords: 'actions morph menu' },
  { id: 'popover', label: '13. Popover', group: 'official', keywords: 'unfold floating card' },
  { id: 'menu', label: '14. Menu', group: 'official', keywords: 'context submenu radio shortcut' },
  { id: 'search', label: '15. Search', group: 'official', keywords: 'command spotlight droplets' },
  { id: 'input', label: '16. Input', group: 'official', keywords: 'text field form shake' },
  { id: 'dialog', label: '17. Dialog', group: 'official', keywords: 'modal alert confirm' },
  { id: 'accordion', label: '18. Accordion', group: 'official', keywords: 'collapse faq pills tiles' },
  { id: 'toast', label: '19. Toast', group: 'official', keywords: 'notification snackbar pile' },
  { id: 'date-reel', label: '20. Date Reel', group: 'official', keywords: 'time date picker wheel drum', badge: 'Fixed' },
  { id: 'sweep', label: '21. Sweep', group: 'official', keywords: 'page wave transition theme' },
  { id: 'carousel', label: '22. Carousel', group: 'official', keywords: 'slides gallery autoplay' },

  // Extended 14 Workspace, Data & AI Controls
  { id: 'number-roll', label: '23. Number Roll', group: 'extended', keywords: 'odometer digit clock time swap', badge: 'New' },
  { id: 'tooltip', label: '24. Tooltip', group: 'extended', keywords: 'hover hint shortcut kbd', badge: 'New' },
  { id: 'alert', label: '25. Alert', group: 'extended', keywords: 'banner warning error callout', badge: 'New' },
  { id: 'textarea', label: '26. Textarea', group: 'extended', keywords: 'prompt editor multiline chat', badge: 'New' },
  { id: 'number-input', label: '27. Number Input', group: 'extended', keywords: 'stepper counter numeric temperature', badge: 'New' },
  { id: 'tag', label: '28. Tag & Chip', group: 'extended', keywords: 'filter label token closable', badge: 'New' },
  { id: 'avatar', label: '29. Avatar', group: 'extended', keywords: 'user profile status stack group', badge: 'New' },
  { id: 'progress', label: '30. Progress', group: 'extended', keywords: 'loading bar ring gauge percent', badge: 'New' },
  { id: 'skeleton', label: '31. Skeleton', group: 'extended', keywords: 'shimmer placeholder loading', badge: 'New' },
  { id: 'drawer', label: '32. Drawer', group: 'extended', keywords: 'sheet sidebar slide panel inspector', badge: 'New' },
  { id: 'tree', label: '33. Tree', group: 'extended', keywords: 'file folder explorer hierarchy', badge: 'New' },
  { id: 'table', label: '34. Table', group: 'extended', keywords: 'data grid sort rows selection', badge: 'New' },
  { id: 'pagination', label: '35. Pagination & Kbd', group: 'extended', keywords: 'pages breadcrumb shortcut keys', badge: 'New' },
  { id: 'timeline', label: '36. Timeline & Empty', group: 'extended', keywords: 'steps trace log history empty', badge: 'New' },
  { id: 'model-selector', label: '37. Model Selector', group: 'extended', keywords: 'llm provider reasoning effort glow thinking bar', badge: 'Glow' },
  { id: 'message-bubble', label: '38. Message Bubble', group: 'extended', keywords: 'chat user assistant bubble notice conversation', badge: 'New' },
  { id: 'tool-call', label: '39. Tool Call & Think', group: 'extended', keywords: 'tool disclosure thinking trace diff command', badge: 'New' },
  { id: 'context-menu', label: '40. Context Menu', group: 'extended', keywords: 'right click popup menu actions', badge: 'New' },
  { id: 'nav-menu', label: '41. Nav Menu', group: 'extended', keywords: 'sidebar settings navigation list', badge: 'New' },
]

type CategoryScope = 'all' | 'official' | 'extended'
type BackdropStyle = 'minimal' | 'aurora' | 'grid'

export function PlaygroundApp() {
  const [theme, setTheme] = useState<ThemeMode>('dark')
  const [tempo, setTempo] = useState<GlassTempo>('default')
  const [backdropStyle, setBackdropStyle] = useState<BackdropStyle>('aurora')
  const [scope, setScope] = useState<CategoryScope>('all')
  const [activeId, setActiveId] = useState<string>('all')
  const [query, setQuery] = useState('')

  const isDark = theme === 'dark'
  const q = query.trim().toLowerCase()

  const filteredNav = useMemo(() => {
    return COMPONENT_ITEMS.filter(item => {
      if (scope !== 'all' && item.group !== scope) return false
      if (!q) return true
      return (
        item.label.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.keywords.includes(q)
      )
    })
  }, [q, scope])

  const visibleIdSet = useMemo(() => new Set(filteredNav.map(i => i.id)), [filteredNav])

  const shouldShow = (id: string) => {
    if (activeId !== 'all') return activeId === id
    return visibleIdSet.has(id)
  }

  const officialNav = filteredNav.filter(i => i.group === 'official')
  const extendedNav = filteredNav.filter(i => i.group === 'extended')

  return (
    <GlassProvider theme={theme} tempo={tempo}>
      <GlassToaster side="top" align="end" />

      <div
        className={`relative min-h-screen transition-colors duration-300 ${
          isDark ? 'bg-[#050507] text-white' : 'bg-[#f4f5f7] text-neutral-900'
        }`}
      >
        {/* 可切换全局背景纹理，方便随时观察透明折射效果 */}
        {backdropStyle === 'aurora' && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 opacity-55"
            style={{
              backgroundImage: isDark
                ? 'radial-gradient(circle at 12% 18%, rgba(0,102,255,0.16), transparent 38%), radial-gradient(circle at 86% 24%, rgba(168,85,247,0.14), transparent 40%), radial-gradient(circle at 52% 88%, rgba(16,185,129,0.11), transparent 44%)'
                : 'radial-gradient(circle at 12% 18%, rgba(0,102,255,0.10), transparent 38%), radial-gradient(circle at 86% 24%, rgba(236,72,153,0.09), transparent 40%), radial-gradient(circle at 52% 88%, rgba(16,185,129,0.09), transparent 44%)',
            }}
          />
        )}
        {backdropStyle === 'grid' && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0"
            style={{
              backgroundImage: isDark
                ? 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)'
                : 'radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
        )}

        <header
          data-sweep-above=""
          className={`sticky top-0 z-40 border-b backdrop-blur-xl ${
            isDark ? 'border-white/[0.07] bg-[#050507]/82' : 'border-black/[0.07] bg-[#f4f5f7]/82'
          }`}
        >
          <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-2.5">
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold tracking-tight">My Liquid Glass UI</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  isDark ? 'bg-white/10 text-neutral-300' : 'bg-black/6 text-neutral-600'
                }`}
              >
                41 Components · 22 Core + 19 Extended
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <GlassTabs
                aria-label="Backdrop scene"
                size="sm"
                value={backdropStyle}
                onValueChange={setBackdropStyle}
                options={[
                  { value: 'minimal', label: 'Flat' },
                  { value: 'aurora', label: 'Aurora' },
                  { value: 'grid', label: 'Dots' },
                ]}
              />
              <GlassTabs
                aria-label="Tempo"
                size="sm"
                value={tempo}
                onValueChange={setTempo}
                options={[
                  { value: 'default', label: 'Default' },
                  { value: 'quick', label: 'Quick' },
                ]}
              />
              <GlassTabs
                aria-label="Theme"
                size="sm"
                value={isDark ? 'dark' : 'light'}
                onValueChange={v => setTheme(v)}
                options={[
                  { value: 'dark', label: 'Dark' },
                  { value: 'light', label: 'Light' },
                ]}
              />
            </div>
          </div>
        </header>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-[248px_minmax(0,1fr)]">
          {/* 左侧分组检索与导航栏 */}
          <aside className="flex flex-col gap-3 lg:sticky lg:top-24 lg:h-[calc(100vh-7rem)]">
            <GlassInput
              size="sm"
              aria-label="Filter components"
              placeholder="Filter 41 components…"
              value={query}
              onValueChange={v => {
                setQuery(v)
                setActiveId('all')
              }}
            />

            {/* 分类切换胶囊 */}
            <div className="grid grid-cols-3 gap-1 rounded-xl p-1 text-[11px] font-semibold bg-current/[0.05]">
              {(
                [
                  { id: 'all', label: 'All (41)' },
                  { id: 'official', label: 'Core (22)' },
                  { id: 'extended', label: 'Ext (19)' },
                ] as const
              ).map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setScope(tab.id)
                    setActiveId('all')
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className={`cursor-pointer rounded-lg py-1.5 text-center transition-colors ${
                    scope === tab.id
                      ? isDark
                        ? 'bg-white/14 text-white'
                        : 'bg-white text-neutral-950 shadow-2xs'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <nav className="flex flex-row gap-1 overflow-x-auto pb-2 lg:flex-1 lg:flex-col lg:overflow-y-auto lg:pr-1">
              <button
                type="button"
                onClick={() => {
                  setActiveId('all')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                  activeId === 'all'
                    ? isDark
                      ? 'bg-white/10 text-white'
                      : 'bg-black/8 text-neutral-950'
                    : isDark
                      ? 'text-neutral-400 hover:bg-white/5 hover:text-white'
                      : 'text-neutral-600 hover:bg-black/4 hover:text-neutral-900'
                }`}
              >
                <span>Show All Matching</span>
                <span className="rounded-full bg-[#0066FF]/20 px-2 py-0.5 text-[10px] font-semibold text-[#3b82f6]">
                  {filteredNav.length}
                </span>
              </button>

              {officialNav.length > 0 && (
                <>
                  <div className="mt-3 mb-1 hidden px-3 text-[10px] font-semibold tracking-wider uppercase opacity-45 lg:block">
                    Official Optical Core (01–22)
                  </div>
                  {officialNav.map(item => {
                    const selected = activeId === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveId(item.id)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                        className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-left text-[13px] font-medium transition-colors ${
                          selected
                            ? isDark
                              ? 'bg-white/10 text-white'
                              : 'bg-black/8 text-neutral-950'
                            : isDark
                              ? 'text-neutral-400 hover:bg-white/5 hover:text-white'
                              : 'text-neutral-600 hover:bg-black/4 hover:text-neutral-900'
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        {item.badge && (
                          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </>
              )}

              {extendedNav.length > 0 && (
                <>
                  <div className="mt-3 mb-1 hidden px-3 text-[10px] font-semibold tracking-wider uppercase opacity-45 lg:block">
                    Extended Workspace &amp; AI (23–41)
                  </div>
                  {extendedNav.map(item => {
                    const selected = activeId === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveId(item.id)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                        className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-left text-[13px] font-medium transition-colors ${
                          selected
                            ? isDark
                              ? 'bg-white/10 text-white'
                              : 'bg-black/8 text-neutral-950'
                            : isDark
                              ? 'text-neutral-400 hover:bg-white/5 hover:text-white'
                              : 'text-neutral-600 hover:bg-black/4 hover:text-neutral-900'
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        {item.badge && (
                          <span className="rounded-full bg-[#0066FF]/20 px-2 py-0.5 text-[10px] font-semibold text-[#3b82f6]">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </>
              )}
            </nav>
          </aside>

          {/* 右侧全部 36 个组件交互展示区 */}
          <main className="flex min-w-0 flex-col gap-6">
            {filteredNav.length === 0 ? (
              <GlassEmpty
                title={`No component matches "${query}"`}
                description="Try searching by component name or capability (e.g. time, tree, table, drawer, prompt)."
                action={
                  <GlassButton
                    size="sm"
                    material="tinted"
                    className="bg-[#0066FF] text-white"
                    onClick={() => {
                      setQuery('')
                      setScope('all')
                      setActiveId('all')
                    }}
                  >
                    Reset Filter
                  </GlassButton>
                }
              />
            ) : (
              <>
                <PartOneSections isDark={isDark} shouldShow={shouldShow} />
                <PartTwoSections
                  isDark={isDark}
                  shouldShow={shouldShow}
                  onToggleTheme={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
                />
                <PartThreeSections isDark={isDark} shouldShow={shouldShow} />
              </>
            )}
          </main>
        </div>
      </div>
    </GlassProvider>
  )
}
