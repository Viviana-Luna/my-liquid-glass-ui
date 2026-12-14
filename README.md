# My Liquid Glass UI (`my-liquid-glass-ui`)

自用私有 **React 19 WebGL2 液态玻璃统一 UI 组件库**。完整收录 `bilalgursen/liquid-glass`（MIT）全部 **22 类官方 WebGL2 光学核心组件**，并针对桌面端 IDE 与 AI Agent 工作台（如 `MyDeepSeekHarness`、`myhoney`）向上扩展了 **15 类高频业务组件**（包含星芒流光 `推理等级 · Xhigh` 滑块卡、多渠道模型选择器、数字时间滚轮翻牌、目录树、数据表格、侧边抽屉等），共计 **37 类组件**。

## 核心架构特性

- **单共享 WebGL2 上下文 & 静止零功耗**：全页面所有玻璃控件共用同一个按需驱动的 WebGL2 渲染器；当弹簧动画静止时自动停止 `requestAnimationFrame`，后台闲置 GPU 占用为 `0%`；无 WebGL2 环境自动平滑回退至纯 CSS 磨砂外观。
- **宿主零 Tailwind 依赖、零全局样式污染**：组件库在自身构建阶段通过 `@tailwindcss/postcss` 将内部工具类静态预编译至 `dist/style.css`，且**刻意剔除了 Tailwind Preflight 全局重置层**。接入任何现有 React / Electron 项目时，宿主无需安装 Tailwind CSS，也不会冲掉原有的按钮、边框、字体或旧组件库（如过渡期并存的 `antd`）样式。
- **双命名统一导出**：所有组件均同时提供 `Glass*` 显式命名（如 `GlassButton`、`GlassModelSelector`）与类 Ant Design / Element UI 的简洁别名（如 `Button`、`Modal`、`Select`、`ModelSelector`、`ReasoningBar`）。
- **防误开源锁死**：`package.json` 已设置 `"private": true`，彻底杜绝手滑执行 `npm publish` 误发到公共仓库；同时 `.gitignore` 已放开 `dist/`，支持通过个人 **GitHub 私有仓库（`git+ssh`）100% 免费跨项目安装与一键同步更新**。

---

## 一、本库本地开发与预览（Quick Start）

要求：**Node.js >= 20**、**pnpm**、宿主 **React 19**。

```bash
cd /Users/luna/MyProject/my-liquid-glass-ui

# 1. 安装依赖
pnpm install

# 2. 启动全量 37 组件交互预览站（默认端口 http://localhost:5180）
pnpm dev

# 3. 类型检查与单元测试
pnpm typecheck
pnpm test

# 4. 打包生产产物（生成 dist/index.mjs, dist/index.cjs, dist/index.d.ts, dist/style.css）
pnpm build
```

---

## 二、私有仓库托管与跨项目同步工作流（永久免费）

### 1. 首次推送到你自己的 GitHub 私有仓库（一次性操作）

1. 在 GitHub 上新建一个 **Private（私有）** 空仓库，例如：`Viviana-Luna/my-liquid-glass-ui`（不要勾选初始化 README）。
2. 在本库根目录执行构建并推送（注意先 `pnpm build` 让 `dist/` 随仓库一起提交）：

```bash
cd /Users/luna/MyProject/my-liquid-glass-ui
pnpm build

git init
git add -A
git commit -m "feat: initial 37-component liquid glass ui library"
git branch -M main
git remote add origin git@github.com:Viviana-Luna/my-liquid-glass-ui.git
git push -u origin main
```

### 2. 在其他项目中安装（如 `MyDeepSeekHarness` / `myhoney`）

无需手动拷贝 `dist/` 文件夹，直接在业务项目根目录执行：

```bash
# 直接跟踪 main 分支最新版
pnpm add git+ssh://git@github.com:Viviana-Luna/my-liquid-glass-ui.git

# 或者锁定某个稳定 Git Tag（推荐正式发版项目）
pnpm add git+ssh://git@github.com:Viviana-Luna/my-liquid-glass-ui.git#v0.1.0
```

`pnpm` 会自动通过你本机的 SSH 密钥从私有库拉取预编译好的包放入 `node_modules/my-liquid-glass-ui/`，开箱即用。

### 3. 以后 UI 库更新了，其他项目怎么同步升级？

1. **在 `my-liquid-glass-ui` 中修改并推送新版**：
   ```bash
   cd /Users/luna/MyProject/my-liquid-glass-ui
   pnpm build
   git add -A
   git commit -m "feat: update components"
   git push
   ```
2. **在任意想升级的业务项目中一键拉取最新包**：
   ```bash
   cd /Users/luna/MyProject/MyDeepSeekHarness
   pnpm up my-liquid-glass-ui
   ```
   > 提示：没执行 `pnpm up` 的老项目会继续安全锁定在各自的 `pnpm-lock.yaml` 旧提交上，不会被意外改崩。

### 4. 本机边改边看实时联调（可选）

如果你正在密集微调某个新组件的光学手感，想在业务项目里保存即秒看效果，无需每次 `git push`：

```bash
# 终端 1：在 UI 库开启监听自动编译
cd /Users/luna/MyProject/my-liquid-glass-ui
pnpm build:watch

# 终端 2：在业务项目里临时软链本地目录
cd /Users/luna/MyProject/MyDeepSeekHarness
pnpm link ../my-liquid-glass-ui
```

调定稿后，在业务项目重新执行一次 `pnpm add git+ssh://git@github.com:Viviana-Luna/my-liquid-glass-ui.git` 切回远程锁版本即可。

---

## 三、代码接入指南（5 分钟上手）

### 1. 在业务项目入口挂载全局样式与 `<GlassProvider>`

在应用根节点（如 `src/main.tsx` 或 `src/renderer/main.tsx`）引入一次预编译样式表并包裹 `GlassProvider`：

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'my-liquid-glass-ui/style.css'
import { GlassProvider, Toaster } from 'my-liquid-glass-ui'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* theme 支持 'dark' | 'light' | 'system'；tempo 支持 'default' | 'quick' */}
    <GlassProvider theme="dark" tempo="default">
      <Toaster side="top" align="end" />
      <App />
    </GlassProvider>
  </StrictMode>,
)
```

### 2. 常用基础与反馈组件调用示例

```tsx
import { useState } from 'react'
import {
  ActionButton,
  Button,
  Card,
  Modal,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
  GlassDialogClose,
  NumberRoll,
  Switch,
  Tabs,
  toast,
} from 'my-liquid-glass-ui'

export function SettingsPanel() {
  const [tab, setTab] = useState<'general' | 'optics'>('general')
  const [liveBlur, setLiveBlur] = useState(true)
  const [tokens, setTokens] = useState(16384)

  return (
    <Card className="p-6 rounded-3xl">
      <Tabs
        value={tab}
        onValueChange={setTab}
        options={[
          { value: 'general', label: '常规设置' },
          { value: 'optics', label: '光学引擎' },
        ]}
      />

      <div className="my-4 text-3xl font-bold">
        {/* 数字变化时按位权 0-9 垂直滚轮平滑过渡 */}
        <NumberRoll value={tokens.toLocaleString()} suffix=" tok" />
      </div>

      <Switch
        checked={liveBlur}
        onChange={setLiveBlur}
        label="启用动态背景折射"
        description="弹簧静止后自动冻结帧循环，0% 闲置 GPU 消耗"
      />

      <div className="mt-6 flex items-center gap-3">
        <Button onClick={() => setTokens(t => t + 4096)}>增加预算</Button>

        <ActionButton
          material="tinted"
          className="bg-[#0066FF] text-white"
          pendingLabel="保存中"
          successLabel="已保存"
          onAction={async () => {
            await new Promise(r => setTimeout(r, 800))
            toast.success('配置已生效')
          }}
        >
          保存配置
        </ActionButton>

        <Modal>
          <GlassDialogTrigger>打开弹窗</GlassDialogTrigger>
          <GlassDialogContent>
            <GlassDialogTitle>重置工作区配置？</GlassDialogTitle>
            <GlassDialogDescription>该操作会将当前会话参数恢复为默认值。</GlassDialogDescription>
            <GlassDialogFooter>
              <GlassDialogClose>取消</GlassDialogClose>
              <GlassDialogClose variant="solid" onClick={() => toast('已重置')}>
                确认
              </GlassDialogClose>
            </GlassDialogFooter>
          </GlassDialogContent>
        </Modal>
      </div>
    </Card>
  )
}
```

### 3. AI Agent 招牌组合：模型选择器 + 星芒流光推理等级滑块 + Prompt 输入框

`ModelSelector` 支持多渠道分组、实时检索，并在弹层底部及外部联动渲染带**流星拖尾、四角星芒与溢出日冕白圆钮**的 `ReasoningBar`（`Off` → `Low` → `Medium` → `High` → `Xhigh`）：

```tsx
import { useState } from 'react'
import {
  Button,
  ModelSelector,
  ReasoningBar,
  Textarea,
  type GlassModelProviderGroup,
  type GlassModelSelection,
} from 'my-liquid-glass-ui'

const CATALOG: GlassModelProviderGroup[] = [
  {
    id: 'openai-codex',
    name: 'OpenAI · Codex',
    models: [
      {
        id: 'gpt-5.2-codex',
        name: 'GPT-5.2 Codex',
        badge: 'Preset',
        contextWindow: '400K',
        reasoningEfforts: ['low', 'medium', 'high', 'xhigh'],
        defaultReasoningEffort: 'xhigh',
      },
      {
        id: 'gpt-4.1-mini',
        name: 'GPT-4.1 Mini',
        contextWindow: '1M',
        reasoningEfforts: false, // 非推理模型自动隐藏推理等级滑条
      },
    ],
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    models: [
      {
        id: 'deepseek-v3.2',
        name: 'DeepSeek V3.2',
        contextWindow: '128K',
        reasoningEfforts: ['off', 'low', 'medium', 'high', 'xhigh'],
        defaultReasoningEffort: 'xhigh',
      },
    ],
  },
]

export function AgentComposer() {
  const [prompt, setPrompt] = useState('')
  const [selection, setSelection] = useState<GlassModelSelection>({
    providerId: 'openai-codex',
    modelId: 'gpt-5.2-codex',
    reasoningEffort: 'xhigh',
  })

  return (
    <div className="flex flex-col gap-3">
      <Textarea
        placeholder="输入你的 Agent 指令…"
        value={prompt}
        onValueChange={setPrompt}
        maxLength={4000}
        footer={
          <div className="flex w-full items-center justify-between gap-2">
            {/* compact 模式适合嵌在输入框工具栏；点击弹层底部自带星芒「推理等级」滑块卡 */}
            <ModelSelector
              compact
              showInlineReasoningBar={false}
              groups={CATALOG}
              value={selection}
              onValueChange={setSelection}
            />
            <Button size="sm" material="tinted" className="bg-[#0066FF] text-white">
              发送 ↵
            </Button>
          </div>
        }
      />

      {/* 也可以把「推理等级 · Xhigh」星芒流光卡单独摆在任意设置页或面板里 */}
      {selection.reasoningEffort && (
        <ReasoningBar
          title="推理等级"
          value={selection.reasoningEffort}
          onValueChange={effort => setSelection(s => ({ ...s, reasoningEffort: effort }))}
        />
      )}
    </div>
  )
}
```

---

## 四、全量 37 类组件速查目录

### 1. 官方核心光学组件（01–22）

| 序号 | 组件名 | 简洁别名 | 核心能力与常用属性 |
| :--- | :--- | :--- | :--- |
| 01 | `GlassButton` | `Button` | `material="clear" \| "tinted"`、`size="sm" \| "md" \| "lg" \| "xl"`、凝胶牵引 `pull`、异步点击加载态 |
| 02 | `GlassActionButton` | `ActionButton` | 独立箭头液滴点击融回主体、`onAction` Promise 流转、`resetKey` / `resetAfter` |
| 03 | `GlassTabs` + `GlassLens` | `Tabs` / `Segmented` | 横向/纵向放大镜滑行胶囊透镜 |
| 04 | `GlassBadge` | `Badge` | 高透/染色胶囊徽标、状态圆点 `dotColor`、长文本无缝跑马灯 `speed` |
| 05 | `GlassSlideToConfirm` | `SlideToConfirm` | 流光滑动确认轨道、填充跟手或 `fill={false} mirror` 裸轨镜像模式 |
| 06 | `GlassCard` | `Card` | 磨砂玻璃卡片（`blur > 0`）与纯透明边缘折射透镜卡（`blur={0}`） |
| 07 | `RangeSlider` | `Slider` / `GlassSlider` | 按压膨胀水晶滑块、`restFrost={0}` 常驻透亮模式、首尾图标 |
| 08 | `Switch` | `GlassSwitch` | iOS 26 比例药丸拨杆，按压/拖拽膨胀 1.55 倍折射轨道 |
| 09 | `Checkbox` + `Icon` | `GlassCheckbox` | 悬挑玻璃帽折射勾选动画，支持 `shape="rounded" \| "circle"` |
| 10 | `GlassSelect` | `Select` | 下拉列表从胶囊液态拉伸展开为同一连续玻璃体 |
| 11 | `GlassButtonGroup` | `ButtonGroup` | 共享折射透镜、嵌套分合、悬停展开图标文字 `reveal` |
| 12 | `GlassDropdownMenu` | `DropdownMenu` | 颈部拉伸展开与 `over="center" \| "edge"` 原地形变菜单 |
| 13 | `GlassPopover` | `Popover` | 触发按钮直接展开变形为磨砂气泡卡片 |
| 14 | `GlassMenu` | `Menu` | 桌面级多级子菜单 `Sub`、`CheckboxItem`、`RadioGroup` 与快捷键 `Shortcut` |
| 15 | `GlassSearch` | `Search` | 悬停自动萌发分层液滴 `layers`、行内补全与异步搜索面板 |
| 16 | `GlassInput` + `GlassInputError` | `Input` + `Field` | 清空按钮液滴分离、前后缀插槽 `start`/`end`、校验失败弹性抖动 |
| 17 | `GlassDialog` | `Dialog` / `Modal` | 标准模态框、Apple HIG `alert` 确认框与命令式 `createConfirm()` |
| 18 | `GlassAccordion` | `Accordion` | `variant="pills"`（胶囊形变 + 前后关闭圆钮）与 `variant="tiles"`（弹性推开磁贴） |
| 19 | `GlassToaster` + `toast` | `Toaster` + `toast` | 页面聚拢涟漪通知、堆叠点击展开列表、支持 `toast.promise` |
| 20 | `GlassDateReel` | `DateReel` | `mode="time" \| "date" \| "datetime"` 3D 鼓轮时间日期选择器（12/24 小时制） |
| 21 | `sweepPage` / `sweepFrom` | `sweepPage` | 基于 View Transitions API 的全屏 WebGL2 折射光波转场函数 |
| 22 | `GlassCarousel` | `Carousel` | 自动轮播、液滴分离播放键、横纵切换与 `bend` WebGL2 曲面折弯玻璃边缘 |

### 2. 扩展桌面端与 AI 工作台组件（23–37）

| 序号 | 组件名 | 简洁别名 | 核心能力与常用属性 |
| :--- | :--- | :--- | :--- |
| 23 | `GlassNumberRoll` / `GlassTextSwap` | `NumberRoll` / `TextSwap` | 位权对齐 `0–9` 垂直鼓轮翻牌与双向柔焦升降切词，消除时间/数值切换生硬闪变 |
| 24 | `GlassTooltip` | `Tooltip` | `top` / `bottom` / `left` / `right` 四向磨砂悬浮提示气泡 + `shortcut` 快捷键角标 |
| 25 | `GlassAlert` | `Alert` | `info` / `success` / `warning` / `error` / `neutral` 玻璃状态横幅，支持 `closable` 与 `action` |
| 26 | `GlassTextarea` | `Textarea` | 自动撑高多行磨砂编辑框，内置滚轮字数统计与底部 `footer` 工具栏插槽 |
| 27 | `GlassNumberInput` | `NumberInput` | 玻璃步进数值调节器，支持小数精度、`suffix` 单位与 `Shift + ↑/↓` ×10 步进 |
| 28 | `GlassTag` | `Tag` / `Chip` | 6 种语义色调玻璃标签，支持 `selectable` 筛选切换与 `closable` 移除 |
| 29 | `GlassAvatar` / `GlassAvatarGroup` | `Avatar` / `AvatarGroup` | 高光边框头像（圆形/超椭圆、在线发光点）与 `max` 溢出 `+N` 堆叠头像组 |
| 30 | `GlassProgress` | `Progress` | `variant="bar"` 液态线型进度条、`indeterminate` 波浪态与 `variant="ring"` 环形仪表 |
| 31 | `GlassSkeleton` | `Skeleton` | 斜向高光扫掠磨砂骨架屏（`text`、`circle`、`rect`、`card`） |
| 32 | `GlassDrawer` | `Drawer` / `Sheet` | `right` / `left` / `bottom` 三向磨砂滑出抽屉面板（支持 `ESC` 与遮罩关闭） |
| 33 | `GlassTree` | `Tree` | 可折叠层级目录与文件资源树，支持节点 `badge` 与玻璃高亮选中态 |
| 34 | `GlassTable` | `Table` | 支持列点击排序、WebGL2 复选框多选与空状态回退的磨砂数据表格 |
| 35 | `GlassPagination` / `GlassBreadcrumb` / `GlassKbd` | `Pagination` / `Breadcrumb` / `Kbd` | 智能省略分页条、胶囊路径面包屑与 3D 立体玻璃快捷键帽 |
| 36 | `GlassTimeline` / `GlassEmpty` | `Timeline` / `Empty` | Agent 步骤执行轨迹时间轴（完成/发光运行中/等待/错误）与磨砂空状态卡片 |
| 37 | `GlassModelSelector` / `GlassReasoningBar` | `ModelSelector` / `ReasoningBar` | 多渠道可搜索模型选择器 + 带流星拖尾、四角星芒与金日冕圆钮的 `推理等级`（`Off` → `Xhigh`）滑块卡 |

---

## 五、桌面端高帧率使用建议

- **焦点交互层尽情用 WebGL2 玻璃**：顶部导航栏、主操作按钮、模型选择器、弹窗、抽屉、底部输入框工具栏和分段标签，使用 `clear` 或 `tinted` 材质能获得最强的边缘弯曲折射与弹簧反馈。
- **百行级高密度列表保持外玻内轻**：像 `Tree`（文件树/数据库树）和 `Table`（会话列表）本库已默认采用“外层 `GlassCard` 折射 + 内部行纯 CSS 轻量高亮”的分层结构，即使同屏渲染上百个节点也能在 Electron 桌面端稳跑 120fps。
