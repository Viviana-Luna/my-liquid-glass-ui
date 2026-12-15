// @vitest-environment jsdom
import { act, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as UI from '../src/index'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let activeRoot: ReturnType<typeof createRoot> | null = null
let activeHost: HTMLDivElement | null = null

function render(node: ReactNode): HTMLDivElement {
  activeHost = document.createElement('div')
  document.body.appendChild(activeHost)
  activeRoot = createRoot(activeHost)
  act(() => {
    activeRoot!.render(<UI.GlassProvider theme="light">{node}</UI.GlassProvider>)
  })
  return activeHost
}

afterEach(() => {
  if (activeRoot) {
    act(() => {
      activeRoot!.unmount()
    })
    activeRoot = null
  }
  activeHost?.remove()
  activeHost = null
  document.body.innerHTML = ''
})

describe('my-liquid-glass-ui complete 41-component catalog', () => {
  it('exports all 22 official core optical components and unified aliases', () => {
    expect(UI.GlassProvider).toBeTypeOf('function')
    expect(UI.GlassButton).toBe(UI.Button)
    expect(UI.GlassActionButton).toBe(UI.ActionButton)
    expect(UI.GlassTabs).toBe(UI.Tabs)
    expect(UI.GlassBadge).toBe(UI.Badge)
    expect(UI.GlassSlideToConfirm).toBe(UI.SlideToConfirm)
    expect(UI.GlassCard).toBe(UI.Card)
    expect(UI.RangeSlider).toBe(UI.Slider)
    expect(UI.Switch).toBe(UI.GlassSwitch)
    expect(UI.Checkbox).toBe(UI.GlassCheckbox)
    expect(UI.GlassSelect).toBe(UI.Select)
    expect(UI.GlassButtonGroup).toBe(UI.ButtonGroup)
    expect(UI.GlassDropdownMenu).toBe(UI.DropdownMenu)
    expect(UI.GlassPopover).toBe(UI.Popover)
    expect(UI.GlassMenu).toBe(UI.Menu)
    expect(UI.GlassSearch).toBe(UI.Search)
    expect(UI.GlassInput).toBe(UI.Input)
    expect(UI.GlassDialog).toBe(UI.Modal)
    expect(UI.GlassAccordion).toBe(UI.Accordion)
    expect(UI.GlassToaster).toBe(UI.Toaster)
    expect(UI.GlassDateReel).toBe(UI.DateReel)
    expect(UI.sweepPage).toBeTypeOf('function')
    expect(UI.GlassCarousel).toBe(UI.Carousel)
  })

  it('exports all 19 extended workspace, data & AI glass components and aliases', () => {
    expect(UI.GlassNumberRoll).toBe(UI.NumberRoll)
    expect(UI.GlassTextSwap).toBe(UI.TextSwap)
    expect(UI.GlassTooltip).toBe(UI.Tooltip)
    expect(UI.GlassAlert).toBe(UI.Alert)
    expect(UI.GlassTextarea).toBe(UI.Textarea)
    expect(UI.GlassNumberInput).toBe(UI.NumberInput)
    expect(UI.GlassTag).toBe(UI.Tag)
    expect(UI.GlassTag).toBe(UI.Chip)
    expect(UI.GlassAvatar).toBe(UI.Avatar)
    expect(UI.GlassAvatarGroup).toBe(UI.AvatarGroup)
    expect(UI.GlassProgress).toBe(UI.Progress)
    expect(UI.GlassSkeleton).toBe(UI.Skeleton)
    expect(UI.GlassDrawer).toBe(UI.Drawer)
    expect(UI.GlassDrawer).toBe(UI.Sheet)
    expect(UI.GlassTree).toBe(UI.Tree)
    expect(UI.GlassTable).toBe(UI.Table)
    expect(UI.GlassPagination).toBe(UI.Pagination)
    expect(UI.GlassBreadcrumb).toBe(UI.Breadcrumb)
    expect(UI.GlassKbd).toBe(UI.Kbd)
    expect(UI.GlassTimeline).toBe(UI.Timeline)
    expect(UI.GlassEmpty).toBe(UI.Empty)
    expect(UI.GlassModelSelector).toBe(UI.ModelSelector)
    expect(UI.GlassReasoningBar).toBe(UI.ReasoningBar)
    expect(UI.GlassMessageBubble).toBe(UI.MessageBubble)
    expect(UI.GlassMessageNotice).toBe(UI.MessageNotice)
    expect(UI.GlassToolCall).toBe(UI.ToolCall)
    expect(UI.GlassToolCallMeta).toBe(UI.ToolCallMeta)
    expect(UI.GlassThinkingBlock).toBe(UI.ThinkingBlock)
    expect(UI.GlassContextMenu).toBe(UI.ContextMenu)
    expect(UI.GlassNavMenu).toBe(UI.NavMenu)
  })

  it('renders GlassMessageBubble and GlassMessageNotice with semantic roles', () => {
    const host = render(
      <div>
        <UI.GlassMessageBubble role="user" optical={false} timestamp="14:20:00">
          用户提问文本
        </UI.GlassMessageBubble>
        <UI.GlassMessageBubble role="assistant" status="interrupted">
          助手部分回答
        </UI.GlassMessageBubble>
        <UI.GlassMessageNotice severity="error" title="本轮运行失败" description="连接超时" code="ETIMEDOUT" />
      </div>,
    )

    const userBubble = host.querySelector('[data-glass-message-role="user"]')
    expect(userBubble?.textContent).toContain('用户提问文本')
    expect(userBubble?.textContent).toContain('14:20:00')

    const assistantBubble = host.querySelector('[data-glass-message-role="assistant"]')
    expect(assistantBubble?.textContent).toContain('已停止生成')

    const alert = host.querySelector('[role="alert"]')
    expect(alert?.textContent).toContain('本轮运行失败')
    expect(alert?.textContent).toContain('ETIMEDOUT')
  })

  it('toggles GlassToolCall and GlassThinkingBlock lazily on summary click', () => {
    const onOpenChange = vi.fn()
    const host = render(
      <div>
        <UI.GlassToolCall
          title="编辑文件"
          summary="src/app.tsx"
          status="success"
          badges={[{ text: '+12', tone: 'positive' }]}
          onOpenChange={onOpenChange}
        >
          <UI.GlassToolCallFields fields={[{ key: '目标路径', value: 'src/app.tsx' }]} />
        </UI.GlassToolCall>
        <UI.GlassThinkingBlock active preview="分析依赖图中…">
          <p>内部思考正文</p>
        </UI.GlassThinkingBlock>
      </div>,
    )

    const tool = host.querySelector<HTMLDetailsElement>('[data-glass-tool-call]')
    expect(tool).not.toBeNull()
    expect(tool?.open).toBe(false)
    expect(host.textContent).not.toContain('目标路径')
    expect(tool!.querySelector('summary')?.textContent).toContain('src/app.tsx')

    const summary = tool!.querySelector('summary')!
    act(() => {
      summary.click()
    })
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(tool?.open).toBe(true)
    expect(summary.textContent).not.toContain('src/app.tsx')
    expect(host.textContent).toContain('目标路径')
    expect(host.textContent).toContain('+12')

    const thinking = host.querySelector<HTMLDetailsElement>('[data-glass-thinking]')
    expect(thinking?.dataset.active).toBe('true')
    expect(thinking?.textContent).toContain('分析依赖图中…')
  })

  it('dismisses GlassTooltip on Escape and supports asChild without wrapper span', () => {
    vi.useFakeTimers()
    try {
      const host = render(
        <UI.GlassTooltip content="新建对话" shortcut="⌘N" delay={50} asChild>
          <button type="button" data-testid="tip-btn">
            新建
          </button>
        </UI.GlassTooltip>,
      )

      const btn = host.querySelector<HTMLButtonElement>('[data-testid="tip-btn"]')!
      expect(btn.parentElement?.tagName).toBe('DIV')

      act(() => {
        btn.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
        btn.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }))
        vi.advanceTimersByTime(60)
      })
      expect(document.body.querySelector('[role="tooltip"]')?.textContent).toContain('新建对话')

      act(() => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      })
      expect(document.body.querySelector('[role="tooltip"]')).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  it('opens GlassContextMenu on right-click and dispatches selected item', () => {
    const onSelect = vi.fn()
    const host = render(
      <UI.GlassContextMenu
        items={[
          { key: 'rename', label: '重命名' },
          { key: 'sep', type: 'divider' },
          { key: 'delete', label: '删除', danger: true },
        ]}
        onSelect={onSelect}
      >
        <div data-testid="zone">右键区</div>
      </UI.GlassContextMenu>,
    )

    const zone = host.querySelector('[data-testid="zone"]')!
    act(() => {
      zone.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 60, clientY: 80 }))
    })

    const menu = document.body.querySelector('[role="menu"]')
    expect(menu).not.toBeNull()
    const items = menu!.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')
    expect(items).toHaveLength(2)

    act(() => {
      items[1]!.click()
    })
    expect(onSelect).toHaveBeenCalledWith('delete')
    expect(document.body.querySelector('[role="menu"]')).toBeNull()
  })

  it('supports GlassNavMenu selection, Switch aria-label without fallback text, and GlassTree lazy load', () => {
    const onNav = vi.fn()
    const onLoadData = vi.fn()
    const host = render(
      <div>
        <UI.GlassNavMenu
          aria-label="设置导航"
          value="general"
          onValueChange={onNav}
          items={[
            { key: 'general', label: '通用' },
            { key: 'models', label: '模型' },
          ]}
        />
        <UI.Switch aria-label="自动检查更新" checked />
        <UI.GlassTree
          borderless
          loadData={onLoadData}
          data={[{ id: 'db-1', label: '主库', isLeaf: false }]}
        />
      </div>,
    )

    const navButtons = host.querySelectorAll<HTMLButtonElement>('ul[aria-label="设置导航"] button')
    expect(navButtons[0]?.getAttribute('aria-current')).toBe('page')
    act(() => {
      navButtons[1]!.click()
    })
    expect(onNav).toHaveBeenCalledWith('models')

    const sw = host.querySelector('[role="switch"]')
    expect(sw?.getAttribute('aria-label')).toBe('自动检查更新')
    expect(host.textContent).not.toContain('Notifications')

    const treeBtn = host.querySelector<HTMLButtonElement>('[data-tree-node-id="db-1"] button')!
    act(() => {
      treeBtn.click()
    })
    expect(onLoadData).toHaveBeenCalledTimes(1)
  })
})
