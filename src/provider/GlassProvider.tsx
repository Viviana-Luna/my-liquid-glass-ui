/**
 * 全局液态玻璃配置器（GlassProvider）：
 * 统一挂载 <GlassStyles /> 核心关键帧与图层规则，同步明暗主题（.dark / data-mlg-theme）、
 * 全局动画节奏（setGlassTempo: 'default' | 'quick'）以及强调色令牌（--mlg-accent）。
 */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { setGlassTempo, type GlassTempo } from '../liquid-glass/engine'
import { GlassStyles } from '../liquid-glass/glass-layer'

export type ThemeMode = 'dark' | 'light' | 'system'

export interface GlassContextValue {
  readonly theme: ThemeMode
  readonly isDark: boolean
  readonly tempo: GlassTempo
  readonly accentColor: string
}

const GlassContext = createContext<GlassContextValue>({
  theme: 'dark',
  isDark: true,
  tempo: 'default',
  accentColor: '#0066ff',
})

export function useGlassConfig(): GlassContextValue {
  return useContext(GlassContext)
}

export interface GlassProviderProps {
  /** 明暗主题：'dark' | 'light' | 'system'（默认 'dark'）。 */
  readonly theme?: ThemeMode
  /** 全局动效节奏：'default' | 'quick'（默认 'default'）。 */
  readonly tempo?: GlassTempo
  /** 全局主强调色（默认苹果液态蓝 '#0066ff'）。 */
  readonly accentColor?: string
  /** 是否将 .dark 类名与 data-mlg-theme 同步至 document.documentElement，使 Portal 弹窗/菜单自动继承明暗主题（默认 true）。 */
  readonly syncDocumentRoot?: boolean
  readonly className?: string
  readonly style?: CSSProperties
  readonly children: ReactNode
}

export function GlassProvider({
  theme = 'dark',
  tempo = 'default',
  accentColor = '#0066ff',
  syncDocumentRoot = true,
  className = '',
  style,
  children,
}: GlassProviderProps) {
  const [systemDark, setSystemDark] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true,
  )

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => setSystemDark(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    setGlassTempo(tempo)
  }, [tempo])

  const isDark = theme === 'dark' || (theme === 'system' && systemDark)

  useEffect(() => {
    if (!syncDocumentRoot || typeof document === 'undefined') return
    const root = document.documentElement
    root.classList.toggle('dark', isDark)
    root.dataset.mlgTheme = isDark ? 'dark' : 'light'
    root.style.colorScheme = isDark ? 'dark' : 'light'
    root.style.setProperty('--mlg-accent', accentColor)
  }, [accentColor, isDark, syncDocumentRoot])

  const value = useMemo<GlassContextValue>(
    () => ({ theme, isDark, tempo, accentColor }),
    [accentColor, isDark, tempo, theme],
  )

  return (
    <GlassContext.Provider value={value}>
      <GlassStyles />
      <div
        data-mlg-theme={isDark ? 'dark' : 'light'}
        className={[isDark ? 'dark' : '', className].filter(Boolean).join(' ')}
        style={{ '--mlg-accent': accentColor, ...style } as CSSProperties}
      >
        {children}
      </div>
    </GlassContext.Provider>
  )
}
