import { useState } from 'react'
import {
  GlassAlert,
  GlassAvatar,
  GlassAvatarGroup,
  GlassBreadcrumb,
  GlassButton,
  GlassDrawer,
  GlassEmpty,
  GlassKbd,
  GlassModelSelector,
  GlassNumberInput,
  GlassNumberRoll,
  GlassPagination,
  GlassProgress,
  GlassReasoningBar,
  GlassSkeleton,
  GlassTable,
  GlassTag,
  GlassTextarea,
  GlassTextSwap,
  GlassTimeline,
  GlassTooltip,
  GlassTree,
  Icon,
  toast,
  type GlassDrawerSide,
  type GlassModelProviderGroup,
  type GlassModelSelection,
  type GlassTableColumn,
  type GlassTreeNode,
  type ReasoningEffortLevel,
} from 'my-liquid-glass-ui'
import { SectionCard } from './PartOne'

const MODEL_CATALOG: readonly GlassModelProviderGroup[] = [
  {
    id: 'openai-codex',
    name: 'OpenAI · Codex',
    models: [
      {
        id: 'gpt-5.2-codex',
        name: 'GPT-5.2 Codex',
        badge: 'Preset',
        contextWindow: '400K',
        description: 'Codex-aligned apply_patch & context compaction loop',
        tags: ['coding', 'agent', 'reasoning'],
        reasoningEfforts: ['low', 'medium', 'high', 'xhigh'],
        defaultReasoningEffort: 'xhigh',
      },
      {
        id: 'o4-mini-high',
        name: 'o4-mini',
        contextWindow: '200K',
        description: 'Fast STEM & multi-tool orchestration',
        tags: ['fast', 'reasoning'],
        reasoningEfforts: ['low', 'medium', 'high'],
        defaultReasoningEffort: 'medium',
      },
      {
        id: 'gpt-4.1-mini',
        name: 'GPT-4.1 Mini',
        contextWindow: '1M',
        description: 'Low-latency direct chat without thinking overhead',
        tags: ['non-reasoning', 'fast'],
        reasoningEfforts: false,
      },
    ],
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    models: [
      {
        id: 'deepseek-v3.2-reasoner',
        name: 'DeepSeek V3.2',
        badge: 'PTC',
        contextWindow: '128K',
        description: 'Native DeepSeek Harness & Programmatic Tool Calling',
        tags: ['deepseek', 'ptc', 'reasoning'],
        reasoningEfforts: ['off', 'low', 'medium', 'high', 'xhigh'],
        defaultReasoningEffort: 'xhigh',
      },
      {
        id: 'deepseek-v4-flash',
        name: 'DeepSeek V4 Flash',
        contextWindow: '256K',
        description: 'High-throughput subagent worker model',
        tags: ['flash', 'subagent'],
        reasoningEfforts: ['off', 'low', 'high', 'xhigh'],
        defaultReasoningEffort: 'low',
      },
    ],
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    models: [
      {
        id: 'claude-4.5-sonnet',
        name: 'Claude 4.5 Sonnet',
        badge: 'Agentic',
        contextWindow: '200K',
        description: 'str_replace_editor native coding & UI craftsmanship',
        tags: ['claude', 'vision', 'reasoning'],
        reasoningEfforts: ['off', 'low', 'medium', 'high', 'xhigh'],
        defaultReasoningEffort: 'high',
      },
      {
        id: 'claude-opus-4.7',
        name: 'Claude Opus 4.7',
        contextWindow: '1M',
        description: 'Deep architecture & long-horizon agentic execution',
        tags: ['flagship', 'reasoning'],
        reasoningEfforts: ['low', 'medium', 'high', 'xhigh'],
        defaultReasoningEffort: 'xhigh',
      },
    ],
  },
  {
    id: 'google',
    name: 'Google',
    models: [
      {
        id: 'gemini-2.5-pro',
        name: 'Gemini 2.5 Pro',
        contextWindow: '1M',
        description: 'Long-context multimodal codebase & video synthesis',
        tags: ['multimodal', '1m', 'reasoning'],
        reasoningEfforts: ['off', 'low', 'medium', 'high', 'xhigh'],
        defaultReasoningEffort: 'high',
      },
    ],
  },
]

const WORKSPACE_TREE: GlassTreeNode[] = [
  {
    id: 'src',
    label: 'src',
    badge: '37 ui',
    children: [
      {
        id: 'liquid-glass',
        label: 'liquid-glass',
        badge: 'core',
        children: [
          { id: 'engine.ts', label: 'engine.ts', badge: '179 KB' },
          { id: 'glass-layer.tsx', label: 'glass-layer.tsx', badge: 'WebGL2' },
          { id: 'glass-date-reel.tsx', label: 'glass-date-reel.tsx' },
        ],
      },
      {
        id: 'extensions',
        label: 'extensions',
        badge: '15 new',
        children: [
          { id: 'glass-model-selector.tsx', label: 'glass-model-selector.tsx', badge: 'Glow' },
          { id: 'glass-number-roll.tsx', label: 'glass-number-roll.tsx' },
          { id: 'glass-tree.tsx', label: 'glass-tree.tsx' },
          { id: 'glass-table.tsx', label: 'glass-table.tsx' },
          { id: 'glass-drawer.tsx', label: 'glass-drawer.tsx' },
        ],
      },
      { id: 'index.ts', label: 'index.ts' },
    ],
  },
  {
    id: 'playground',
    label: 'playground',
    children: [
      { id: 'App.tsx', label: 'App.tsx' },
      { id: 'PartThree.tsx', label: 'PartThree.tsx' },
    ],
  },
]

type AgentSessionRow = {
  id: string
  agent: string
  model: string
  tokens: number
  latencyMs: number
  status: 'Active' | 'Compacted' | 'Idle'
}

const AGENT_ROWS: AgentSessionRow[] = [
  { id: 's-101', agent: 'Codex Architect', model: 'GPT-5.2 Codex', tokens: 68420, latencyMs: 320, status: 'Active' },
  { id: 's-102', agent: 'DeepSeek Coder', model: 'DeepSeek V3.2', tokens: 124900, latencyMs: 210, status: 'Compacted' },
  { id: 's-103', agent: 'UI Inspector', model: 'Claude 4.5 Sonnet', tokens: 31850, latencyMs: 410, status: 'Active' },
  { id: 's-104', agent: 'Memory Indexer', model: 'Gemini 2.5 Pro', tokens: 14200, latencyMs: 185, status: 'Idle' },
]

export function PartThreeSections({
  isDark,
  shouldShow,
}: {
  readonly isDark: boolean
  readonly shouldShow: (id: string) => boolean
}) {
  const [rollIndex, setRollIndex] = useState(0)
  const rollPresets = [
    { clock: '09:41:00', tokens: '12,480', label: 'Morning Standup' },
    { clock: '14:25:30', tokens: '86,920', label: 'Afternoon Build' },
    { clock: '23:59:59', tokens: '204,800', label: 'Midnight Deploy' },
  ] as const
  const activeRoll = rollPresets[rollIndex] ?? rollPresets[0]

  const [modelSelection, setModelSelection] = useState<GlassModelSelection>({
    providerId: 'openai-codex',
    modelId: 'gpt-5.2-codex',
    reasoningEffort: 'xhigh',
  })
  const [standaloneEffort, setStandaloneEffort] = useState<ReasoningEffortLevel>('xhigh')

  const [promptText, setPromptText] = useState(
    'Refactor the Agent tool loop to lazy-load skill schemas and keep idle GPU usage at 0%.',
  )
  const [temperature, setTemperature] = useState(0.7)
  const [maxTokens, setMaxTokens] = useState(4096)
  const [topK, setTopK] = useState(40)

  const [selectedTags, setSelectedTags] = useState<string[]>(['webgl2', 'react19'])
  const [progressVal, setProgressVal] = useState(72)
  const [skeletonLoading, setSkeletonLoading] = useState(true)

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerSide, setDrawerSide] = useState<GlassDrawerSide>('right')
  const [selectedFile, setSelectedFile] = useState('glass-model-selector.tsx')
  const [selectedRows, setSelectedRows] = useState<string[]>(['s-101'])
  const [page, setPage] = useState(3)
  const [showEmptyDemo, setShowEmptyDemo] = useState(false)

  const toggleTag = (id: string) => {
    setSelectedTags(prev => (prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]))
  }

  const columns: GlassTableColumn<AgentSessionRow>[] = [
    {
      key: 'agent',
      title: 'Session / Agent',
      sortable: true,
      render: row => <span className="font-medium">{row.agent}</span>,
    },
    {
      key: 'model',
      title: 'Model',
      sortable: true,
      render: row => <span className="text-xs opacity-75">{row.model}</span>,
    },
    {
      key: 'tokens',
      title: 'Context Tokens',
      align: 'right',
      sortable: true,
      sortValue: row => row.tokens,
      render: row => (
        <span className="font-mono text-xs">
          <GlassNumberRoll value={row.tokens.toLocaleString()} />
        </span>
      ),
    },
    {
      key: 'latencyMs',
      title: 'TTFT',
      align: 'right',
      sortable: true,
      sortValue: row => row.latencyMs,
      render: row => <span className="font-mono text-xs opacity-75">{row.latencyMs} ms</span>,
    },
    {
      key: 'status',
      title: 'Status',
      align: 'center',
      render: row => (
        <GlassTag
          size="sm"
          dot
          color={row.status === 'Active' ? 'emerald' : row.status === 'Compacted' ? 'blue' : 'neutral'}
        >
          {row.status}
        </GlassTag>
      ),
    },
  ]

  return (
    <>
      {/* 23. Number Roll & Text Swap */}
      {shouldShow('number-roll') && (
        <SectionCard
          id="number-roll"
          number="23"
          title="Number Roll & Text Swap"
          tag="Extended"
          subtitle="Place-aligned 0–9 odometer drums & blur-morphing text transitions for clocks, timers, metrics & token counters."
          isDark={isDark}
        >
          <div className="flex flex-col items-center gap-5 py-4">
            <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
              <div
                className={`flex flex-col items-center justify-center rounded-2xl border p-5 ${
                  isDark ? 'border-white/[0.07] bg-white/[0.02]' : 'border-black/[0.06] bg-black/[0.015]'
                }`}
              >
                <span className="text-[11px] font-semibold tracking-wider text-sky-400 uppercase">
                  <GlassTextSwap text={activeRoll.label} />
                </span>
                <div className="mt-1.5 font-mono text-4xl font-bold tracking-tight">
                  <GlassNumberRoll value={activeRoll.clock} />
                </div>
              </div>

              <div
                className={`flex flex-col items-center justify-center rounded-2xl border p-5 ${
                  isDark ? 'border-white/[0.07] bg-white/[0.02]' : 'border-black/[0.06] bg-black/[0.015]'
                }`}
              >
                <span className="text-[11px] font-semibold tracking-wider uppercase opacity-55">
                  Context Window Usage
                </span>
                <div className="mt-1.5 text-4xl font-bold tracking-tight">
                  <GlassNumberRoll
                    value={activeRoll.tokens}
                    suffix={<span className="text-sm font-medium opacity-50">tok</span>}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {rollPresets.map((p, idx) => (
                <GlassButton
                  key={p.clock}
                  size="sm"
                  material={rollIndex === idx ? 'tinted' : 'clear'}
                  className={rollIndex === idx ? 'bg-[#0066FF] text-white' : ''}
                  onClick={() => setRollIndex(idx)}
                >
                  {p.clock} · {p.label}
                </GlassButton>
              ))}
            </div>
          </div>
        </SectionCard>
      )}

      {/* 24. Tooltip */}
      {shouldShow('tooltip') && (
        <SectionCard
          id="tooltip"
          number="24"
          title="Tooltip"
          tag="Extended"
          subtitle="Frosted glass floating hints across top/bottom/left/right placements with optional keyboard shortcut badges."
          isDark={isDark}
        >
          <div className="flex flex-wrap items-center justify-center gap-4 py-5">
            <GlassTooltip content="Quick Open Command Palette" shortcut="⌘K" side="top">
              <GlassButton material="clear">Hover Top (⌘K)</GlassButton>
            </GlassTooltip>

            <GlassTooltip content="Toggle Inspector Drawer" shortcut="⌘I" side="bottom">
              <GlassButton material="clear">Hover Bottom</GlassButton>
            </GlassTooltip>

            <GlassTooltip content="Previous History Turn" side="left">
              <GlassButton material="clear">Hover Left</GlassButton>
            </GlassTooltip>

            <GlassTooltip content="Deploy Active Agent Preset" shortcut="⇧⌘D" side="right">
              <GlassButton material="tinted" className="bg-[#0066FF] text-white">
                Hover Right
              </GlassButton>
            </GlassTooltip>
          </div>
        </SectionCard>
      )}

      {/* 25. Alert */}
      {shouldShow('alert') && (
        <SectionCard
          id="alert"
          number="25"
          title="Alert"
          tag="Extended"
          subtitle="Inline frosted glass callout banners for Info, Success, Warning & Error diagnostics with actions and dismiss."
          isDark={isDark}
        >
          <div className="grid grid-cols-1 gap-3.5 py-2 md:grid-cols-2">
            <GlassAlert variant="info" title="Context Compaction Ready">
              Conversation reached 82% capacity. Older tool outputs will be summarized seamlessly.
            </GlassAlert>
            <GlassAlert variant="success" title="WebGL2 Context Shared" closable>
              All 37 components render through a single demand-driven canvas with 0% idle GPU load.
            </GlassAlert>
            <GlassAlert variant="warning" title="Rate Limit Approaching">
              Antigravity quota resets in 42 minutes. Local preview and offline builds remain active.
            </GlassAlert>
            <GlassAlert
              variant="error"
              title="MCP Sandbox Connection Dropped"
              action={
                <GlassButton
                  size="sm"
                  material="tinted"
                  className="bg-rose-600 text-white"
                  onClick={() => toast.success('Reconnected to local MCP server')}
                >
                  Reconnect
                </GlassButton>
              }
            >
              Socket closed unexpectedly on port 5180.
            </GlassAlert>
          </div>
        </SectionCard>
      )}

      {/* 26. Textarea */}
      {shouldShow('textarea') && (
        <SectionCard
          id="textarea"
          number="26"
          title="Textarea (Prompt Composer)"
          tag="Extended"
          subtitle="Auto-resizing frosted glass multi-line editor paired directly with compact GlassModelSelector & glowing reasoning bar."
          isDark={isDark}
        >
          <div className="mx-auto flex max-w-2xl flex-col gap-3 py-2">
            <GlassTextarea
              label="Agent System Instruction / Prompt"
              placeholder="Ask your agent or describe a workflow…"
              value={promptText}
              onValueChange={setPromptText}
              maxLength={500}
              footer={
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <GlassModelSelector
                    compact
                    showInlineReasoningBar={false}
                    groups={MODEL_CATALOG}
                    value={modelSelection}
                    onValueChange={setModelSelection}
                  />
                  <GlassButton
                    size="sm"
                    material="tinted"
                    className="bg-[#0066FF] text-white"
                    onClick={() =>
                      toast.success(`Dispatched to ${modelSelection.modelId}`, {
                        description: `Reasoning effort: ${modelSelection.reasoningEffort ?? 'none'}`,
                      })
                    }
                  >
                    Send ↵
                  </GlassButton>
                </div>
              }
            />
            {modelSelection.reasoningEffort && (
              <GlassReasoningBar
                size="sm"
                framed={false}
                value={modelSelection.reasoningEffort}
                onValueChange={lvl =>
                  setModelSelection(prev => ({ ...prev, reasoningEffort: lvl }))
                }
              />
            )}
          </div>
        </SectionCard>
      )}

      {/* 27. Number Input */}
      {shouldShow('number-input') && (
        <SectionCard
          id="number-input"
          number="27"
          title="Number Input"
          tag="Extended"
          subtitle="Tactile liquid-glass numeric steppers with precision decimals, unit suffixes & Shift+Arrow ×10 stepping."
          isDark={isDark}
        >
          <div className="flex flex-wrap items-end justify-center gap-6 py-4">
            <GlassNumberInput
              label="Temperature (step 0.1)"
              min={0}
              max={2}
              step={0.1}
              value={temperature}
              onValueChange={setTemperature}
            />
            <GlassNumberInput
              label="Max Output Tokens"
              min={256}
              max={32768}
              step={256}
              suffix="tok"
              value={maxTokens}
              onValueChange={setMaxTokens}
            />
            <GlassNumberInput
              size="sm"
              label="Top-K Sampling (sm)"
              min={1}
              max={100}
              step={1}
              value={topK}
              onValueChange={setTopK}
            />
          </div>
        </SectionCard>
      )}

      {/* 28. Tag / Chip */}
      {shouldShow('tag') && (
        <SectionCard
          id="tag"
          number="28"
          title="Tag & Filter Chip"
          tag="Extended"
          subtitle="Semantic tinted glass tags, interactive selectable filter pills, status dots & closable tokens."
          isDark={isDark}
          backdrop
        >
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {(
                [
                  { id: 'webgl2', label: 'WebGL2 Shaders', color: 'blue' },
                  { id: 'react19', label: 'React 19', color: 'emerald' },
                  { id: 'notailwind', label: 'Zero Host Tailwind', color: 'purple' },
                  { id: 'hig', label: 'Apple HIG Springs', color: 'amber' },
                ] as const
              ).map(item => (
                <GlassTag
                  key={item.id}
                  color={item.color}
                  dot
                  selectable
                  selected={selectedTags.includes(item.id)}
                  onSelectedChange={() => toggleTag(item.id)}
                >
                  {item.label}
                </GlassTag>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <GlassTag color="neutral" closable onClose={() => toast('Removed filter: v0.1.0')}>
                release: v0.1.0
              </GlassTag>
              <GlassTag color="rose" dot closable onClose={() => toast('Removed filter: P0')}>
                priority: P0
              </GlassTag>
              <GlassTag color="emerald" size="sm">
                MIT Licensed
              </GlassTag>
            </div>
          </div>
        </SectionCard>
      )}

      {/* 29. Avatar & Avatar Group */}
      {shouldShow('avatar') && (
        <SectionCard
          id="avatar"
          number="29"
          title="Avatar & Avatar Group"
          tag="Extended"
          subtitle="Specular glass-rimmed avatars across sm/md/lg/xl, circle & squircle shapes, glowing presence dots & stacked groups."
          isDark={isDark}
        >
          <div className="flex flex-wrap items-center justify-around gap-8 py-4">
            <div className="flex items-center gap-4">
              <GlassAvatar size="sm" name="Luna" status="online" />
              <GlassAvatar
                size="md"
                name="Codex Agent"
                status="busy"
                gradient="from-purple-500 to-pink-500"
              />
              <GlassAvatar
                size="lg"
                shape="squircle"
                name="DeepSeek"
                status="online"
                gradient="from-emerald-500 to-teal-600"
              />
              <GlassAvatar
                size="xl"
                shape="squircle"
                fallback={<Icon name="sparkle" size={24} />}
                status="away"
                gradient="from-amber-500 to-orange-600"
              />
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="text-xs opacity-60">Multi-Agent Swarm Stack (max=4)</span>
              <GlassAvatarGroup max={4} size="md">
                <GlassAvatar name="Luna" gradient="from-sky-500 to-blue-600" />
                <GlassAvatar name="Claude" gradient="from-amber-500 to-orange-600" />
                <GlassAvatar name="Codex" gradient="from-emerald-500 to-teal-600" />
                <GlassAvatar name="Gemini" gradient="from-purple-500 to-indigo-600" />
                <GlassAvatar name="Pi" gradient="from-rose-500 to-pink-600" />
                <GlassAvatar name="Honey" gradient="from-cyan-500 to-sky-600" />
              </GlassAvatarGroup>
            </div>
          </div>
        </SectionCard>
      )}

      {/* 30. Progress */}
      {shouldShow('progress') && (
        <SectionCard
          id="progress"
          number="30"
          title="Progress"
          tag="Extended"
          subtitle="Linear specular liquid bars, indeterminate shimmer wave, and circular SVG glass gauges with rolling percentages."
          isDark={isDark}
        >
          <div className="grid grid-cols-1 items-center gap-8 py-3 md:grid-cols-[1fr_auto]">
            <div className="flex flex-col gap-4">
              <GlassProgress
                label="Shader Bundle Compilation"
                value={progressVal}
                color="blue"
              />
              <GlassProgress
                label="Context Memory Compression"
                value={Math.min(100, Math.round(progressVal * 1.15))}
                color="emerald"
                size="sm"
              />
              <GlassProgress
                label="Streaming Subagent Output (Indeterminate)"
                indeterminate
                color="purple"
                size="sm"
              />
              <div className="flex flex-wrap gap-2 pt-1">
                {[25, 50, 72, 100].map(v => (
                  <GlassButton key={v} size="sm" onClick={() => setProgressVal(v)}>
                    Set {v}%
                  </GlassButton>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-5">
              <GlassProgress variant="ring" value={progressVal} color="blue" label="GPU Cache" />
              <GlassProgress
                variant="ring"
                value={Math.max(12, 100 - progressVal)}
                color="amber"
                label="Quota Left"
              />
            </div>
          </div>
        </SectionCard>
      )}

      {/* 31. Skeleton */}
      {shouldShow('skeleton') && (
        <SectionCard
          id="skeleton"
          number="31"
          title="Skeleton"
          tag="Extended"
          subtitle="Translucent frosted placeholders with diagonal specular light-sweep for streaming responses & async cards."
          isDark={isDark}
        >
          <div className="mb-4 flex justify-end">
            <GlassButton size="sm" onClick={() => setSkeletonLoading(v => !v)}>
              {skeletonLoading ? 'Show Loaded Content' : 'Show Glass Skeleton'}
            </GlassButton>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {skeletonLoading ? (
              <>
                <GlassSkeleton variant="card" />
                <div className="flex flex-col justify-center gap-4 p-2">
                  <div className="flex items-center gap-3">
                    <GlassSkeleton variant="circle" />
                    <div className="flex-1">
                      <GlassSkeleton lines={2} />
                    </div>
                  </div>
                  <GlassSkeleton variant="rect" height={88} />
                  <GlassSkeleton lines={3} />
                </div>
              </>
            ) : (
              <>
                <div
                  className={`rounded-2xl border p-5 ${
                    isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/8 bg-black/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <GlassAvatar name="MyDSH" status="online" />
                    <div>
                      <div className="text-sm font-semibold">Agent Response Ready</div>
                      <div className="text-xs opacity-60">Rendered in 184 ms</div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed opacity-80">
                    Skeleton placeholders smoothly swap into live glass cards once streaming tokens
                    arrive from the model backend.
                  </p>
                </div>
                <div
                  className={`flex items-center justify-center rounded-2xl border p-5 text-xs opacity-70 ${
                    isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/8 bg-black/[0.02]'
                  }`}
                >
                  Click &ldquo;Show Glass Skeleton&rdquo; above to preview shimmer placeholders again.
                </div>
              </>
            )}
          </div>
        </SectionCard>
      )}

      {/* 32. Drawer / Sheet */}
      {shouldShow('drawer') && (
        <SectionCard
          id="drawer"
          number="32"
          title="Drawer (Slide-Over Sheet)"
          tag="Extended"
          subtitle="Portal-mounted frosted glass inspector panels sliding from Right, Left, or Bottom with ESC & backdrop dismiss."
          isDark={isDark}
        >
          <div className="flex flex-wrap items-center justify-center gap-3 py-4">
            {(['right', 'left', 'bottom'] as const).map(side => (
              <GlassButton
                key={side}
                material={side === 'right' ? 'tinted' : 'clear'}
                className={side === 'right' ? 'bg-[#0066FF] text-white' : ''}
                onClick={() => {
                  setDrawerSide(side)
                  setDrawerOpen(true)
                }}
              >
                Open {side.charAt(0).toUpperCase() + side.slice(1)} Drawer
              </GlassButton>
            ))}
          </div>

          <GlassDrawer
            open={drawerOpen}
            onOpenChange={setDrawerOpen}
            side={drawerSide}
            title={`Agent Runtime Inspector (${drawerSide})`}
            description="Inspect live context window, active skills, and optical parameters."
            footer={
              <>
                <GlassButton size="sm" onClick={() => setDrawerOpen(false)}>
                  Cancel
                </GlassButton>
                <GlassButton
                  size="sm"
                  material="tinted"
                  className="bg-[#0066FF] text-white"
                  onClick={() => {
                    setDrawerOpen(false)
                    toast.success('Inspector configuration applied')
                  }}
                >
                  Apply Changes
                </GlassButton>
              </>
            }
          >
            <div className="flex flex-col gap-4">
              <GlassAlert variant="info" title="Active Session Preset">
                Running Codex-aligned harness loop with lazy-loaded skill definitions.
              </GlassAlert>
              <GlassProgress label="Context Window Fill" value={64} color="blue" />
              <div className="flex items-center justify-between text-xs">
                <span className="opacity-70">Shortcut to close</span>
                <GlassKbd keys={['ESC']} />
              </div>
            </div>
          </GlassDrawer>
        </SectionCard>
      )}

      {/* 33. Tree */}
      {shouldShow('tree') && (
        <SectionCard
          id="tree"
          number="33"
          title="Tree (File & Node Explorer)"
          tag="Extended"
          subtitle="Collapsible hierarchical workspace explorer with branch indicators, file badges & glass selection pill."
          isDark={isDark}
        >
          <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-6 py-2 md:grid-cols-[1.2fr_1fr]">
            <GlassTree
              data={WORKSPACE_TREE}
              value={selectedFile}
              onValueChange={id => setSelectedFile(id)}
              defaultExpanded={['src', 'extensions']}
            />
            <div className="flex flex-col items-start gap-2 text-xs">
              <span className="uppercase tracking-wider opacity-50">Selected Node</span>
              <div className="font-mono text-sm font-semibold text-sky-400">
                <GlassTextSwap text={selectedFile} />
              </div>
              <p className="leading-relaxed opacity-70">
                Click any folder branch to expand or collapse children, or select leaf files to
                update the active editor target.
              </p>
            </div>
          </div>
        </SectionCard>
      )}

      {/* 34. Table */}
      {shouldShow('table') && (
        <SectionCard
          id="table"
          number="34"
          title="Table"
          tag="Extended"
          subtitle="Sortable frosted glass data table with WebGL2 checkbox row multi-selection & rolling token numbers."
          isDark={isDark}
        >
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="opacity-65">
              Selected sessions: <strong className="font-mono">{selectedRows.length}</strong> /{' '}
              {AGENT_ROWS.length}
            </span>
            <span className="opacity-55">Click column headers to sort ↑↓</span>
          </div>
          <GlassTable
            columns={columns}
            data={AGENT_ROWS}
            rowKey={r => r.id}
            selectable
            selectedKeys={selectedRows}
            onSelectedKeysChange={setSelectedRows}
          />
        </SectionCard>
      )}

      {/* 35. Pagination, Breadcrumb & Kbd */}
      {shouldShow('pagination') && (
        <SectionCard
          id="pagination"
          number="35"
          title="Pagination, Breadcrumb & Kbd"
          tag="Extended"
          subtitle="Liquid-glass page pills with smart ellipsis, frosted path breadcrumbs, and tactile 3D glass keycaps."
          isDark={isDark}
        >
          <div className="flex flex-col items-center gap-6 py-3">
            <GlassBreadcrumb
              items={[
                { label: 'Workspace', onClick: () => toast('Navigated to Workspace') },
                { label: 'my-liquid-glass-ui', onClick: () => toast('Navigated to Package') },
                { label: 'src/extensions' },
              ]}
            />

            <GlassPagination page={page} totalPages={12} onPageChange={setPage} />

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
              <span className="inline-flex items-center gap-2 opacity-80">
                Command Palette <GlassKbd keys={['⌘', 'K']} />
              </span>
              <span className="inline-flex items-center gap-2 opacity-80">
                Toggle Sidebar <GlassKbd keys={['⌘', 'B']} />
              </span>
              <span className="inline-flex items-center gap-2 opacity-80">
                Quick Run <GlassKbd keys={['⇧', '⌘', '↵']} />
              </span>
            </div>
          </div>
        </SectionCard>
      )}

      {/* 36. Timeline & Empty */}
      {shouldShow('timeline') && (
        <SectionCard
          id="timeline"
          number="36"
          title="Timeline & Empty State"
          tag="Extended"
          subtitle="Step-by-step agent execution trace timeline (completed, active glow, pending) & frosted empty-state fallback."
          isDark={isDark}
        >
          <div className="mb-4 flex justify-end">
            <GlassButton size="sm" onClick={() => setShowEmptyDemo(v => !v)}>
              {showEmptyDemo ? 'View Execution Timeline' : 'Preview Empty State'}
            </GlassButton>
          </div>

          {showEmptyDemo ? (
            <GlassEmpty
              title="No active tool traces"
              description="Start an agent task or replay a saved session snapshot to inspect step-by-step execution timings."
              action={
                <GlassButton
                  size="sm"
                  material="tinted"
                  className="bg-[#0066FF] text-white"
                  onClick={() => setShowEmptyDemo(false)}
                >
                  Restore Sample Trace
                </GlassButton>
              }
            />
          ) : (
            <div className="mx-auto max-w-2xl">
              <GlassTimeline
                items={[
                  {
                    id: '1',
                    title: 'Loaded Workspace & Optical Shaders',
                    description: 'Precompiled 37 components into dist/style.css without Preflight resets.',
                    meta: '42 ms',
                    time: '08:29:10',
                    status: 'completed',
                  },
                  {
                    id: '2',
                    title: 'Mounted Model Selector & Iridescent Reasoning Bar',
                    description: 'Per-model reasoningEfforts dynamically drive prismatic aura speed & thinking budget.',
                    meta: 'Running',
                    time: '08:57:10',
                    status: 'active',
                  },
                  {
                    id: '3',
                    title: 'Drop Ant Design in Host Projects',
                    description: 'Queued until Antigravity quota resets.',
                    meta: 'Pending',
                    status: 'pending',
                  },
                ]}
              />
            </div>
          )}
        </SectionCard>
      )}

      {/* 37. Model Selector & Glowing Reasoning Bar */}
      {shouldShow('model-selector') && (
        <SectionCard
          id="model-selector"
          number="37"
          title="Model Selector & Starlight Reasoning Slider"
          tag="AI Signature"
          subtitle="Model picker dropdown with embedded '推理等级 · Xhigh' starlight-comet slider track, glowing sun-corona knob & drag/click stepping."
          isDark={isDark}
        >
          <div className="mx-auto flex max-w-xl flex-col gap-7 py-3">
            {/* 完整联动模式：点击下拉框底部内置同款星芒推理滑条，外部也可常驻展示 */}
            <div className="flex flex-col gap-2.5">
              <div className="text-xs font-semibold tracking-wider uppercase opacity-55">
                1 · Model Picker (Click trigger to also see embedded popup slider) + Coupled Bar
              </div>
              <GlassModelSelector
                groups={MODEL_CATALOG}
                value={modelSelection}
                onValueChange={(next, model) => {
                  setModelSelection(next)
                  toast(`Switched to ${model.name}`, {
                    description: next.reasoningEffort
                      ? `推理等级: ${next.reasoningEffort}`
                      : 'Direct non-reasoning mode',
                  })
                }}
              />
            </div>

            {/* 独立星芒流光推理等级卡片：直接拖拽白玉圆钮从 Off -> Low -> Medium -> High -> Xhigh */}
            <div className="flex flex-col gap-2.5">
              <div className="text-xs font-semibold tracking-wider uppercase opacity-55">
                2 · Standalone Starlight Comet Slider (Drag or click across Off → Xhigh)
              </div>
              <GlassReasoningBar
                value={standaloneEffort}
                onValueChange={setStandaloneEffort}
              />
            </div>
          </div>
        </SectionCard>
      )}
    </>
  )
}
