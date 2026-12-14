import { useState, type ReactNode } from 'react'
import {
  Checkbox,
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassButtonGroupText,
  GlassCard,
  GlassNumberRoll,
  GlassSelect,
  GlassSlideToConfirm,
  GlassTabs,
  GlassTextSwap,
  Icon,
  RangeSlider,
  Switch,
} from 'my-liquid-glass-ui'

export function SectionCard({
  id,
  number,
  title,
  subtitle,
  isDark,
  backdrop = false,
  tag,
  children,
}: {
  readonly id: string
  readonly number: string
  readonly title: string
  readonly subtitle: string
  readonly isDark: boolean
  readonly backdrop?: boolean
  readonly tag?: string
  readonly children: ReactNode
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 overflow-hidden rounded-3xl border p-7 transition-colors ${
        isDark ? 'border-white/[0.06] bg-[#0d0d10]/90' : 'border-black/[0.06] bg-white/92 shadow-xs'
      }`}
    >
      {backdrop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-16 bottom-20 rounded-2xl opacity-85"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 35%, #3b82f6 0%, transparent 45%), radial-gradient(circle at 82% 28%, #ec4899 0%, transparent 45%), radial-gradient(circle at 52% 82%, #f59e0b 0%, transparent 48%), repeating-linear-gradient(90deg, rgba(255,255,255,0.10) 0 1px, transparent 1px 28px)',
          }}
        />
      )}
      <div className="relative z-10 mb-5 flex items-baseline justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`font-mono text-xs ${isDark ? 'text-neutral-500' : 'text-neutral-400'}`}
            >
              {number}
            </span>
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            {tag && (
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  isDark
                    ? 'bg-sky-500/15 text-sky-300'
                    : 'bg-sky-500/10 text-[#0066FF]'
                }`}
              >
                {tag}
              </span>
            )}
          </div>
          <p className={`mt-1 text-sm ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
            {subtitle}
          </p>
        </div>
      </div>
      <div className="relative z-10">{children}</div>
    </section>
  )
}

const DISTANCE_BY_RANGE: Record<'day' | 'week' | 'month' | 'year', { km: string; period: string }> = {
  day: { km: '8.4', period: 'day' },
  week: { km: '52.6', period: 'week' },
  month: { km: '214', period: 'month' },
  year: { km: '2,480', period: 'year' },
}

function addMinutesToTime(hhmm: string, delta: number): string {
  const [h = 0, m = 0] = hhmm.split(':').map(Number)
  const total = (((h * 60 + m + delta) % 1440) + 1440) % 1440
  const nh = String(Math.floor(total / 60)).padStart(2, '0')
  const nm = String(total % 60).padStart(2, '0')
  return `${nh}:${nm}`
}

export function PartOneSections({
  isDark,
  shouldShow,
}: {
  readonly isDark: boolean
  readonly shouldShow: (id: string) => boolean
}) {
  const [savedLabel, setSavedLabel] = useState('Save changes')
  const [deployReset, setDeployReset] = useState(0)
  const [clearActionReset, setClearActionReset] = useState(0)
  const [range, setRange] = useState<'day' | 'week' | 'month' | 'year'>('day')
  const [vTab, setVTab] = useState<'chat' | 'files' | 'git'>('chat')
  const [alarmTime, setAlarmTime] = useState('06:00')
  const [snoozeCount, setSnoozeCount] = useState(0)
  const [sliderMd, setSliderMd] = useState(64)
  const [sliderClear, setSliderClear] = useState(42)
  const [sliderLg, setSliderLg] = useState(78)
  const [sw1, setSw1] = useState(true)
  const [sw2, setSw2] = useState(false)
  const [sw3, setSw3] = useState(true)
  const [cb1, setCb1] = useState(true)
  const [cb2, setCb2] = useState(true)
  const [cb3, setCb3] = useState(false)
  const [sel1, setSel1] = useState('claude-sonnet')
  const [selQuick, setSelQuick] = useState('tokyo')

  const stat = DISTANCE_BY_RANGE[range]

  return (
    <>
      {/* 01. Button */}
      {shouldShow('button') && (
        <SectionCard
          id="button"
          number="01"
          title="Button"
          subtitle="Clear & Tinted materials, sm/md/lg/xl sizes, start/end/disc icons, gel pull & async pending."
          isDark={isDark}
          backdrop
        >
          <div className="flex min-h-48 flex-col items-center justify-center gap-4 py-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <GlassButton material="clear" size="sm">
                Small Clear
              </GlassButton>
              <GlassButton material="clear" size="md" icon={<Icon name="arrow-right" />}>
                Clear Glass
              </GlassButton>
              <GlassButton
                material="tinted"
                size="lg"
                className="bg-[#0066FF] text-white"
                icon={<Icon name="sparkle" />}
                iconPosition="start"
              >
                Tinted Primary
              </GlassButton>
              <GlassButton material="tinted" size="xl" className="bg-neutral-900 text-white">
                XL Capsule
              </GlassButton>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <GlassButton
                material="clear"
                aria-label="Settings"
                className="w-10 px-0"
                icon={<Icon name="settings" />}
              />
              <GlassButton material="clear" pull={false}>
                Static (pull=false)
              </GlassButton>
              <GlassButton
                material="tinted"
                className="bg-emerald-600 text-white"
                onClick={async () => {
                  await new Promise(r => window.setTimeout(r, 900))
                  setSavedLabel(prev => (prev === 'Save changes' ? 'Saved ✓' : 'Save changes'))
                }}
              >
                {savedLabel}
              </GlassButton>
              <GlassButton disabled>Disabled</GlassButton>
            </div>
          </div>
        </SectionCard>
      )}

      {/* 02. Action Button */}
      {shouldShow('action-button') && (
        <SectionCard
          id="action-button"
          number="02"
          title="Action Button"
          subtitle="Separate arrow droplet melts into the body on press; tinted, clear, auto-reset & error retry states."
          isDark={isDark}
        >
          <div className="grid grid-cols-1 gap-6 py-4 md:grid-cols-2">
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-current/5 p-6">
              <GlassActionButton
                size="lg"
                material="tinted"
                className="bg-[#0066FF] text-white"
                pendingLabel="Deploying"
                successLabel="Deployed"
                resetKey={deployReset}
                onAction={() => new Promise(r => window.setTimeout(r, 1200))}
              >
                Deploy to production
              </GlassActionButton>
              <button
                type="button"
                onClick={() => setDeployReset(c => c + 1)}
                className="cursor-pointer text-xs opacity-65 hover:opacity-100"
              >
                ↺ Start over
              </button>
            </div>

            <div
              className="relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl p-6"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, rgba(59,130,246,0.35), rgba(236,72,153,0.35))',
              }}
            >
              <GlassActionButton
                size="md"
                material="clear"
                pendingLabel="Publishing"
                successLabel="Published"
                resetAfter={2000}
                resetKey={clearActionReset}
                onAction={() => new Promise(r => window.setTimeout(r, 1000))}
              >
                Clear Auto-Reset
              </GlassActionButton>

              <GlassActionButton
                size="sm"
                material="tinted"
                className="bg-rose-600 text-white"
                pendingLabel="Connecting"
                errorLabel="Failed · Retry"
                onAction={() =>
                  new Promise((_, reject) =>
                    window.setTimeout(() => reject(new Error('timeout')), 800),
                  )
                }
                onActionError={() => setClearActionReset(c => c)}
              >
                Test Error State
              </GlassActionButton>
            </div>
          </div>
        </SectionCard>
      )}

      {/* 03. Tabs */}
      {shouldShow('tabs') && (
        <SectionCard
          id="tabs"
          number="03"
          title="Tabs"
          subtitle="Selection travels as a magnifying WebGL2 lens with rolling 0–9 odometer metric & smooth period swap."
          isDark={isDark}
        >
          <div className="grid grid-cols-1 items-center gap-8 py-4 md:grid-cols-2">
            <div className="flex flex-col items-center gap-5">
              <div className="text-center">
                <div className="flex items-baseline justify-center text-5xl font-bold tracking-tight tabular-nums">
                  <GlassNumberRoll value={stat.km} />
                  <span className="ml-1.5 text-xl font-medium opacity-45">km</span>
                </div>
                <div className="mt-1.5 flex items-center justify-center gap-1 text-xs opacity-65">
                  <span>Distance this</span>
                  <GlassTextSwap text={stat.period} className="font-semibold" />
                </div>
              </div>
              <GlassTabs
                aria-label="Distance range"
                size="md"
                value={range}
                onValueChange={setRange}
                options={[
                  { value: 'day', label: 'Day' },
                  { value: 'week', label: 'Week' },
                  { value: 'month', label: 'Month' },
                  { value: 'year', label: 'Year' },
                ]}
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <GlassTabs
                aria-label="Vertical workspace tabs"
                orientation="vertical"
                size="lg"
                value={vTab}
                onValueChange={setVTab}
                options={[
                  { value: 'chat', label: 'Conversation', icon: <Icon name="sparkle" /> },
                  { value: 'files', label: 'Workspace Files', icon: <Icon name="search" /> },
                  { value: 'git', label: 'Source Control', icon: <Icon name="check" /> },
                ]}
              />
            </div>
          </div>
        </SectionCard>
      )}

      {/* 04. Badge */}
      {shouldShow('badge') && (
        <SectionCard
          id="badge"
          number="04"
          title="Badge"
          subtitle="Clear (tint <= 0.6) & Tinted badges, status dotColor, and continuous marquee text flow."
          isDark={isDark}
          backdrop
        >
          <div className="flex min-h-36 flex-wrap items-center justify-center gap-4 py-4">
            <GlassBadge tint={0.32} dotColor="#34d399">
              Clear Glass · Live
            </GlassBadge>
            <GlassBadge tint={0.85} dotColor="#3b82f6">
              Tinted Frosted Badge
            </GlassBadge>
            <GlassBadge
              tint={0.45}
              dotColor="#f59e0b"
              speed={0.55}
              className="max-w-52"
            >
              Marquee Flowing Status · Single Shared WebGL2 Renderer · Zero Idle Cost
            </GlassBadge>
          </div>
        </SectionCard>
      )}

      {/* 05. Slide to Confirm */}
      {shouldShow('slide-to-confirm') && (
        <SectionCard
          id="slide-to-confirm"
          number="05"
          title="Slide to Confirm"
          subtitle="Wake-up alarm card with rolling Snooze time (+9m), shimmering payment track & bare mirror-rim mode."
          isDark={isDark}
        >
          <div className="grid grid-cols-1 items-center gap-6 py-4 lg:grid-cols-2">
            {/* 官方 /docs 经典闹钟卡片：点 Snooze 时间平滑滚轮递增 */}
            <div
              className="flex flex-col items-center justify-center gap-4 rounded-2xl border p-6"
              style={{
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)',
                backgroundImage: isDark
                  ? 'radial-gradient(circle at 50% 0%, rgba(245,158,11,0.16), transparent 65%)'
                  : 'radial-gradient(circle at 50% 0%, rgba(245,158,11,0.12), transparent 65%)',
              }}
            >
              <div className="text-center">
                <div className="text-xs font-medium tracking-wide uppercase opacity-60">
                  <GlassTextSwap
                    text={snoozeCount === 0 ? 'Time to wake up' : `Snoozed ×${snoozeCount}`}
                  />
                </div>
                <div className="mt-1 text-5xl font-bold tracking-tight tabular-nums">
                  <GlassNumberRoll value={alarmTime} />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <GlassButton
                  size="sm"
                  material="clear"
                  onClick={() => {
                    setAlarmTime(t => addMinutesToTime(t, 9))
                    setSnoozeCount(c => c + 1)
                  }}
                >
                  Snooze +9m
                </GlassButton>
                {snoozeCount > 0 && (
                  <GlassButton
                    size="sm"
                    material="clear"
                    onClick={() => {
                      setAlarmTime('06:00')
                      setSnoozeCount(0)
                    }}
                  >
                    Reset 06:00
                  </GlassButton>
                )}
              </div>

              <GlassSlideToConfirm
                size="md"
                pendingLabel="Stopping…"
                successLabel="Alarm Stopped"
                resetAfter={1600}
                onConfirm={() => new Promise(r => window.setTimeout(r, 650))}
              >
                Slide to stop
              </GlassSlideToConfirm>
            </div>

            <div className="flex flex-col items-center justify-center gap-5">
              <GlassSlideToConfirm
                size="lg"
                pendingLabel="Sending…"
                successLabel="Sent $240"
                resetAfter={1800}
                onConfirm={() => new Promise(r => window.setTimeout(r, 900))}
              >
                Slide to send $240
              </GlassSlideToConfirm>

              <GlassSlideToConfirm
                size="md"
                fill={false}
                mirror
                fillClassName="bg-emerald-500 text-white"
                pendingLabel="Deploying…"
                successLabel="Live"
                resetAfter={1800}
                onConfirm={() => new Promise(r => window.setTimeout(r, 800))}
              >
                Bare track with ambient rim mirror
              </GlassSlideToConfirm>
            </div>
          </div>
        </SectionCard>
      )}

      {/* 06. Card */}
      {shouldShow('card') && (
        <SectionCard
          id="card"
          number="06"
          title="Card"
          subtitle="Frosted glass card (default blur) vs sharp clear refracting card (blur=0, tint=0.22)."
          isDark={isDark}
          backdrop
        >
          <div className="grid min-h-48 grid-cols-1 gap-5 py-3 md:grid-cols-2">
            <GlassCard className="rounded-2xl p-6" blur={16} tint={isDark ? 0.58 : 0.72}>
              <div className="text-sm font-semibold">Frosted Glass Card</div>
              <p className="mt-2 text-xs leading-relaxed opacity-75">
                Soft golden-angle spiral frost in the center while the outer bevel refracts colorful
                shapes behind it.
              </p>
            </GlassCard>

            <GlassCard className="rounded-2xl p-6" blur={0} tint={0.2}>
              <div className="text-sm font-semibold">Clear Lens Card (blur=0)</div>
              <p className="mt-2 text-xs leading-relaxed opacity-85">
                Zero frost: pure transparent lens bending the grid lines and radial colour spheres
                underneath.
              </p>
            </GlassCard>
          </div>
        </SectionCard>
      )}

      {/* 07. Slider */}
      {shouldShow('slider') && (
        <SectionCard
          id="slider"
          number="07"
          title="Slider"
          subtitle="WebGL2 RangeSlider across sm/md/lg/xl sizes, start/end icons, frosted pill vs always-clear restFrost=0."
          isDark={isDark}
        >
          <div className="mx-auto flex max-w-xl flex-col gap-6 py-3">
            <RangeSlider
              size="sm"
              label="Small (8px track) · Custom Emerald"
              color="#10b981"
              value={sliderMd}
              onChange={setSliderMd}
              showValue
              theme={isDark ? 'dark' : 'light'}
            />
            <RangeSlider
              size="md"
              label="Always-Clear Lens (restFrost = 0)"
              restFrost={0}
              startIcon="sun"
              endIcon="sparkle"
              value={sliderClear}
              onChange={setSliderClear}
              showValue
              theme={isDark ? 'dark' : 'light'}
            />
            <RangeSlider
              size="lg"
              label="Large (18px track) with Volume Icons"
              startIcon="minus"
              endIcon="volume"
              value={sliderLg}
              onChange={setSliderLg}
              showValue
              theme={isDark ? 'dark' : 'light'}
            />
          </div>
        </SectionCard>
      )}

      {/* 08. Switch */}
      {shouldShow('switch') && (
        <SectionCard
          id="switch"
          number="08"
          title="Switch"
          subtitle="iOS 26 pill-proportioned frosted knob expanding 1.55x on press/drag: sm/md/lg, description & custom colours."
          isDark={isDark}
        >
          <div className="grid grid-cols-1 gap-6 py-3 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <Switch
                size="sm"
                checked={sw1}
                onChange={setSw1}
                label="Small Switch (22px)"
                theme={isDark ? 'dark' : 'light'}
              />
              <Switch
                size="md"
                checked={sw2}
                onChange={setSw2}
                label="Medium with Description"
                description="Drag or flick the pill knob across the track."
                theme={isDark ? 'dark' : 'light'}
              />
            </div>
            <div className="flex flex-col gap-4">
              <Switch
                size="lg"
                color="#34c759"
                labelSide="left"
                checked={sw3}
                onChange={setSw3}
                label="Large iOS Green (36px)"
                theme={isDark ? 'dark' : 'light'}
              />
              <Switch
                checked
                disabled
                label="Disabled Switch"
                theme={isDark ? 'dark' : 'light'}
              />
            </div>
          </div>
        </SectionCard>
      )}

      {/* 09. Checkbox */}
      {shouldShow('checkbox') && (
        <SectionCard
          id="checkbox"
          number="09"
          title="Checkbox"
          subtitle="Overhanging WebGL2 glass cap bending the check mark underneath: rounded & circle shapes, sm/md/lg sizes."
          isDark={isDark}
        >
          <div className="flex flex-wrap items-start justify-around gap-6 py-3">
            <Checkbox
              size="sm"
              shape="rounded"
              checked={cb1}
              onChange={setCb1}
              label="Small Rounded"
              theme={isDark ? 'dark' : 'light'}
            />
            <Checkbox
              size="md"
              shape="rounded"
              checked={cb2}
              onChange={setCb2}
              label="Medium Checkbox"
              description="Glass cap overhangs and refracts at rest."
              theme={isDark ? 'dark' : 'light'}
            />
            <Checkbox
              size="lg"
              shape="circle"
              color="#8b5cf6"
              checked={cb3}
              onChange={setCb3}
              label="Large Circle Cap"
              description="Circular variant for single-choice look."
              theme={isDark ? 'dark' : 'light'}
            />
            <Checkbox
              checked
              disabled
              label="Disabled"
              theme={isDark ? 'dark' : 'light'}
            />
          </div>
        </SectionCard>
      )}

      {/* 10. Select */}
      {shouldShow('select') && (
        <SectionCard
          id="select"
          number="10"
          title="Select"
          subtitle="Popup list stretches out of the select pill as one continuous body of glass (default vs quick tempo)."
          isDark={isDark}
        >
          <div className="flex flex-wrap items-center justify-center gap-6 py-4">
            <GlassSelect
              label="AI Model"
              value={sel1}
              onValueChange={(v) => {
                if (v !== null) setSel1(v)
              }}
              options={[
                { value: 'claude-sonnet', label: 'Claude 4.5 Sonnet' },
                { value: 'gpt-5-codex', label: 'GPT-5.2 Codex' },
                { value: 'deepseek-v3', label: 'DeepSeek V3.2' },
                { value: 'locked', label: 'Enterprise Locked (Disabled)', disabled: true },
              ]}
            />

            <GlassSelect
              label="Region (Quick Tempo)"
              tempo="quick"
              value={selQuick}
              onValueChange={(v) => {
                if (v !== null) setSelQuick(v)
              }}
              options={[
                { value: 'tokyo', label: 'Tokyo (ap-northeast-1)' },
                { value: 'sfo', label: 'San Francisco (us-west-1)' },
                { value: 'fra', label: 'Frankfurt (eu-central-1)' },
              ]}
            />
          </div>
        </SectionCard>
      )}

      {/* 11. Button Group */}
      {shouldShow('button-group') && (
        <SectionCard
          id="button-group"
          number="11"
          title="Button Group"
          subtitle="Shared glass body, nested 'together & apart' groups, hover-revealing icon labels (reveal), and vertical stack."
          isDark={isDark}
          backdrop
        >
          <div className="flex min-h-44 flex-wrap items-center justify-center gap-6 py-4">
            <GlassButtonGroup aria-label="Mail actions">
              <GlassButtonGroup material="clear">
                <GlassButtonGroupItem reveal="Search">
                  <Icon name="search" />
                </GlassButtonGroupItem>
              </GlassButtonGroup>
              <GlassButtonGroup material="clear">
                <GlassButtonGroupItem reveal="Notifications">
                  <Icon name="bell" />
                </GlassButtonGroupItem>
                <GlassButtonGroupSeparator />
                <GlassButtonGroupItem reveal="Settings">
                  <Icon name="settings" />
                </GlassButtonGroupItem>
                <GlassButtonGroupSeparator />
                <GlassButtonGroupText>v3.4</GlassButtonGroupText>
              </GlassButtonGroup>
            </GlassButtonGroup>

            <GlassButtonGroup material="tinted" className="bg-[#0066FF] text-white">
              <GlassButtonGroupItem>Edit</GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem>Duplicate</GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem>Share</GlassButtonGroupItem>
            </GlassButtonGroup>

            <GlassButtonGroup orientation="vertical" size="sm" material="clear">
              <GlassButtonGroupItem>Top</GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem>Mid</GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem>End</GlassButtonGroupItem>
            </GlassButtonGroup>
          </div>
        </SectionCard>
      )}
    </>
  )
}
