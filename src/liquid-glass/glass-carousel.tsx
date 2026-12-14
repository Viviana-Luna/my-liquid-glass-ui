'use client'

import {
  Carousel,
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPlayToggle,
  CarouselPrevious,
  CarouselViewport,
  createCarouselController,
  type CarouselController,
  type CarouselItemState,
} from '@ui-sdk/react/carousel'
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ComponentProps, type ReactNode } from 'react'

import { drawDom } from './dom-snapshot'
import { BUD, SPRINGS, getGlassEngine, stepSpring, type Spring } from './engine'
import { GlassButton } from './glass-button'
import { GlassLayer, followGlass, type GlassDroplet, type GlassMaterial } from './glass-layer'

export { createCarouselController }

export const CAROUSEL = {
  scale: 0.9,
  dim: 0.5,
  dot: 8,
  bar: 24,
  small: { dot: 6, bar: 18 },
  narrow: 420,
  morph: '400ms cubic-bezier(0.645, 0.045, 0.355, 1)',
  slop: 6,
  edge: 'min(20cqw, 240px)',
  blur: 16,
  layers: 4,
  bend: { push: 2, reach: 2, swell: 0.095, swellReach: 0.89, bow: 0.31, depth: 3.15, split: 1.255 },
  watch: 240,
  glide: 5,
  arrive: { rise: 40, spring: { omega: 10, zeta: 0.8 }, part: 0.15, icon: { from: 0.7, to: 0.99, scale: 0.4, blur: 7 } },
}

export type GlassCarouselProps = {
  children?: ReactNode
  className?: string
  slideSize?: string
  height?: string
} & Omit<ComponentProps<typeof Carousel>, 'children' | 'className' | 'render' | 'align' | 'slidesPerPage'>

export type GlassCarouselSlidesProps = {
  children?: ReactNode
  className?: string
  contentClassName?: string
  fade?: boolean | { edge?: string; blur?: number }
  bend?: boolean | Partial<typeof CAROUSEL.bend>
} & Omit<ComponentProps<typeof CarouselViewport>, 'children' | 'className' | 'render'>

export type GlassCarouselItemProps = {
  children?: ReactNode | ((state: CarouselItemState) => ReactNode)
  className?: string
} & Omit<ComponentProps<typeof CarouselItem>, 'children' | 'className' | 'render'>

export type GlassCarouselControlsProps = {
  children?: ReactNode
  className?: string
} & Omit<ComponentProps<'div'>, 'children' | 'className'>

type Disc = {
  className?: string
  material?: GlassMaterial
  tint?: number
}

export type GlassCarouselIndicatorsProps = Disc & {
  count?: number
  label?: (slide: number) => string
} & Omit<ComponentProps<typeof CarouselIndicatorGroup>, 'children' | 'className' | 'render'>

export type GlassCarouselStepProps = Disc & { children?: ReactNode } & Omit<ComponentProps<typeof CarouselPrevious>, 'children' | 'className' | 'render'>

export type GlassCarouselPlayProps = Disc & {
  labels?: { play: string; pause: string }
} & Omit<ComponentProps<typeof CarouselPlayToggle>, 'children' | 'className' | 'render'>

const Arrival = createContext<GlassDroplet>('none')
const Shared = createContext<{ controller: CarouselController; rotates: boolean; vertical: boolean }>({ controller: null as unknown as CarouselController, rotates: false, vertical: false })

const fadeOf = (edge: string, vertical: boolean) => `linear-gradient(to ${vertical ? 'bottom' : 'right'}, transparent, black ${edge}, black calc(100% - ${edge}), transparent)`

const UPRIGHT = '[data-glass-carousel][data-orientation=vertical]'
const UPRIGHT_CSS = `[data-glass-carousel-bent]>[data-glass-carousel-window][data-orientation=vertical]{-webkit-mask-image:linear-gradient(to bottom,transparent var(--b),black var(--m),black calc(100% - var(--m)),transparent calc(100% - var(--b)));mask-image:linear-gradient(to bottom,transparent var(--b),black var(--m),black calc(100% - var(--m)),transparent calc(100% - var(--b)))}
${UPRIGHT} [data-glass-carousel-dot]>span{width:${CAROUSEL.dot}px;height:${CAROUSEL.dot}px;transition-property:height,background-color}
${UPRIGHT} [data-glass-carousel-dot][data-selected]>span{width:${CAROUSEL.dot}px;height:${CAROUSEL.bar}px}
@container (max-height:${CAROUSEL.narrow}px){${UPRIGHT} [data-glass-carousel-dot]>span{width:${CAROUSEL.small.dot}px;height:${CAROUSEL.small.dot}px}${UPRIGHT} [data-glass-carousel-dot][data-selected]>span{width:${CAROUSEL.small.dot}px;height:${CAROUSEL.small.bar}px}}
${UPRIGHT} [data-glass-carousel-fill]{transform:scaleY(0);transform-origin:50% 0}
${UPRIGHT} [data-glass-carousel-dot][data-selected] [data-glass-carousel-fill]{transform:scaleY(1)}
@keyframes glass-carousel-fill-down{from{transform:scaleY(0)}}
${UPRIGHT}[data-playing] [data-glass-carousel-dot][data-selected] [data-glass-carousel-fill]{animation-name:glass-carousel-fill-down}
[data-glass-carousel-arriving]{opacity:0}
[data-glass-carousel-buds=dots] [data-glass-carousel-play],[data-glass-carousel-buds=steps] [data-glass-carousel-step]{opacity:0}
[data-glass-carousel]:not([data-playing]) [data-glass-carousel-bud-pause],[data-glass-carousel][data-playing] [data-glass-carousel-bud-play]{display:none}
@media (prefers-reduced-motion:reduce){${UPRIGHT} [data-glass-carousel-dot]>span{transition-property:background-color}}
`

const CAROUSEL_CSS = `
[data-glass-carousel-face]{transform-origin:50% 50%;will-change:scale,opacity}
[data-glass-carousel-item]:not([data-active])>[data-glass-carousel-face]{scale:${CAROUSEL.scale};opacity:${CAROUSEL.dim}}
[data-glass-carousel-item] img{-webkit-user-drag:none}
[data-glass-carousel-bent]>[data-glass-carousel-window]{--b:var(--glass-carousel-bend);--m:var(--glass-carousel-meet);-webkit-mask-image:linear-gradient(to right,transparent var(--b),black var(--m),black calc(100% - var(--m)),transparent calc(100% - var(--b)));mask-image:linear-gradient(to right,transparent var(--b),black var(--m),black calc(100% - var(--m)),transparent calc(100% - var(--b)))}
[data-glass-carousel-glass]{visibility:hidden}
[data-glass-carousel-bent]>[data-glass-carousel-glass]{visibility:visible}
[data-glass-carousel-dot]>span{width:${CAROUSEL.dot}px;transition:width ${CAROUSEL.morph},background-color 150ms ease}
[data-glass-carousel-dot][data-selected]>span{width:${CAROUSEL.bar}px}
@container (max-width:${CAROUSEL.narrow}px){[data-glass-carousel-dot]>span{width:${CAROUSEL.small.dot}px}[data-glass-carousel-dot][data-selected]>span{width:${CAROUSEL.small.bar}px}}
[data-glass-carousel-fill]{transform:scaleX(0);transform-origin:0 50%}
[dir=rtl] [data-glass-carousel-fill]{transform-origin:100% 50%}
[data-glass-carousel-dot][data-selected] [data-glass-carousel-fill]{transform:scaleX(1)}
@keyframes glass-carousel-fill{from{transform:scaleX(0)}}
[data-glass-carousel][data-playing] [data-glass-carousel-dot][data-selected] [data-glass-carousel-fill]{animation:glass-carousel-fill var(--carousel-interval,5000ms) linear both}
[data-glass-carousel][data-paused] [data-glass-carousel-fill]{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){[data-glass-carousel-fill]{animation:none!important}[data-glass-carousel-dot]>span{transition:background-color 150ms ease}}
${UPRIGHT_CSS}`

const ROOM = 'px-[calc((100cqw-var(--glass-carousel-slide))/2)]'
const ROOM_UPRIGHT = 'py-[calc((100cqh-var(--glass-carousel-slide))/2)]'

export function GlassCarousel({ children, className = '', orientation = 'horizontal', slideSize, height = '32rem', controller, style, ...rest }: GlassCarouselProps) {
  const [own] = useState(createCarouselController)
  const vertical = orientation === 'vertical'
  const shared = { controller: controller ?? own, rotates: rest.interval !== undefined || rest.playing !== undefined || !!rest.defaultPlaying, vertical }
  return (
    <Shared.Provider value={shared}>
      <style href="liquid-glass-carousel" precedence="default">
        {CAROUSEL_CSS}
      </style>
      <Carousel
        data-glass-carousel=""
        align="center"
        orientation={orientation}
        controller={shared.controller}
        className={vertical ? `flex w-full min-w-0 gap-4 [container-type:size] ${className}` : `@container grid w-full min-w-0 grid-cols-[minmax(0,1fr)] gap-4 ${className}`}
        style={{ ...(vertical ? { height } : null), ...(style as CSSProperties), ['--glass-carousel-slide' as string]: slideSize ?? (vertical ? 'min(60cqh, 308px)' : 'min(72cqw, 308px)') }}
        {...rest}
      >
        {children}
      </Carousel>
    </Shared.Provider>
  )
}

function Blur({ side, edge, blur }: { side: 'left' | 'right' | 'top' | 'bottom'; edge: string; blur: number }) {
  const upright = side === 'top' || side === 'bottom'
  return (
    <div aria-hidden className={`pointer-events-none absolute ${upright ? 'inset-x-0' : 'inset-y-0'} hidden select-none sm:block`} style={{ [side]: 0, [upright ? 'height' : 'width']: edge }}>
      {Array.from({ length: CAROUSEL.layers }, (_, i) => {
        const mask = `linear-gradient(to ${side}, transparent ${(i / CAROUSEL.layers) * 100}%, black ${((i + 1) / CAROUSEL.layers) * 100}%)`
        const filter = `blur(${blur / 2 ** (CAROUSEL.layers - 1 - i)}px)`
        return <div key={i} className="absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask, backdropFilter: filter, WebkitBackdropFilter: filter }} />
      })}
    </div>
  )
}

const BENT = 16
const MEET = 0.4
const GUTTER = 8

const BEND_VERTEX = `#version 300 es
in vec2 p;
void main(){gl_Position=vec4(p,0.,1.);}`

const BEND_FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uOrigin,uWindow,uAtlas,uCell;
uniform float uRatio,uCanvas,uDepth,uMeet,uPush,uReach,uSwell,uSwellReach,uBow,uCols,uSplit,uTurn;
uniform int uCount;
uniform vec4 uBox[${BENT}];
uniform vec2 uLook[${BENT}];
uniform sampler2D uPictures;
out vec4 o;
float fall(float d,float l){float e=exp(-uDepth/l);return max(0.,(exp(-d/l)-e)/(1.-e));}
vec4 slide(vec2 s,vec2 gx,vec2 gy){
for(int i=0;i<${BENT};i++){
if(i>=uCount)break;
vec4 b=uBox[i];
vec2 l=(s-b.xy)/b.zw;
if(abs(l.x)<1.&&abs(l.y)<1.){
float n=uLook[i].y;
vec2 cell=vec2(mod(n,uCols),floor(n/uCols))*(uCell+${GUTTER * 2}.)+${GUTTER}.;
vec2 k=uCell/(2.*b.zw)/uAtlas;
return textureGrad(uPictures,(cell+(l*.5+.5)*uCell)/uAtlas,gx*k,gy*k)*uLook[i].x;}}
return vec4(0.);}
vec2 turn(vec2 a){return uTurn>.5?a.yx:a;}
void main(){
vec2 at=turn(uOrigin+vec2(gl_FragCoord.x,uCanvas-gl_FragCoord.y)/uRatio);
float left=at.x,right=uWindow.x-at.x,mid=uWindow.y*.5;
float yn=clamp((at.y-mid)/(mid*1.3),-1.,1.);
float push=uPush*(1.+uBow*(1.-yn*yn))*(fall(left,uReach)-fall(right,uReach));
float swell=1.+uSwell*(fall(left,uSwellReach)+fall(right,uSwellReach));
vec2 s=turn(vec2(at.x+push,mid+(at.y-mid)/swell));
vec2 gx=dFdx(s),gy=dFdy(s);
vec4 c=slide(s,gx,gy);
if(uSplit>0.){
vec2 far=turn(vec2(push*uSplit,0.));
vec4 r=slide(s+far,gx,gy),b=slide(s-far,gx,gy);
if(c.a>0.)c=vec4(r.a>0.?r.r/r.a*c.a:c.r,c.g,b.a>0.?b.b/b.a*c.a:c.b,c.a);}
float m=clamp((min(left,right)-uDepth)/max(uMeet-uDepth,1.),0.,1.);
c*=(1.-m)/max(1.-c.a*m,1e-4);
o=c;}`

type Bent = { x: number; y: number; w: number; h: number; scale: number; opacity: number }

const BEND_UNIFORMS = ['uOrigin', 'uWindow', 'uAtlas', 'uCell', 'uRatio', 'uCanvas', 'uDepth', 'uMeet', 'uPush', 'uReach', 'uSwell', 'uSwellReach', 'uBow', 'uCols', 'uSplit', 'uTurn', 'uCount', 'uBox', 'uLook'] as const

function buildBend(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, BEND_VERTEX],
    [gl.FRAGMENT_SHADER, BEND_FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0)
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  const at = {} as Record<(typeof BEND_UNIFORMS)[number], WebGLUniformLocation | null>
  for (const name of BEND_UNIFORMS) at[name] = gl.getUniformLocation(program, name)
  return { program, buffer, texture, at }
}

const handBack = (e: Event) => e.preventDefault()

function createBend(frame: HTMLElement, viewport: HTMLElement, canvases: HTMLCanvasElement[], tuned: () => typeof CAROUSEL.bend, again: () => void, vertical: boolean) {
  const sheet = document.createElement('canvas')
  const pen = sheet.getContext('2d')
  if (!pen) return null
  const sides: { canvas: HTMLCanvasElement; gl: WebGL2RenderingContext; made: ReturnType<typeof buildBend>; version: number }[] = []
  const free = () => {
    for (const { canvas, gl, made } of sides) {
      if (made) {
        gl.deleteProgram(made.program)
        gl.deleteBuffer(made.buffer)
        gl.deleteTexture(made.texture)
      }
      if (!canvas.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }
  for (const canvas of canvases) {
    const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false, depth: false, stencil: false })
    if (!gl) {
      free()
      return null
    }
    canvas.addEventListener('webglcontextlost', handBack)
    const made = gl.isContextLost() ? null : buildBend(gl)
    sides.push({ canvas, gl, made, version: -1 })
    if (!made && !gl.isContextLost()) {
      free()
      return null
    }
  }
  let ratio = 1
  let cell = { w: 0, h: 0 }
  let cols = 1
  let version = 0
  let stale = true
  let depth = 0
  let room2 = 0
  let ready = false
  let dead = false

  const late = () => {
    if (dead) return
    stale = true
    again()
  }
  const picture = (items: HTMLElement[]) => {
    const first = items[0]!.getBoundingClientRect()
    ratio = Math.min(2, window.devicePixelRatio || 1)
    cell = { w: Math.ceil(first.width * ratio), h: Math.ceil(first.height * ratio) }
    if (!cell.w || !cell.h) return false
    cols = Math.max(1, Math.min(items.length, Math.floor(4096 / (cell.w + GUTTER * 2))))
    sheet.width = cols * (cell.w + GUTTER * 2)
    sheet.height = Math.ceil(items.length / cols) * (cell.h + GUTTER * 2)
    items.forEach((item, i) => {
      const face = item.firstElementChild as HTMLElement | null
      const was = face ? [face.style.scale, face.style.opacity, face.style.translate] : null
      if (face) [face.style.scale, face.style.opacity, face.style.translate] = ['1', '1', 'none']
      const x = (i % cols) * (cell.w + GUTTER * 2) + GUTTER
      const y = Math.floor(i / cols) * (cell.h + GUTTER * 2) + GUTTER
      pen.save()
      pen.setTransform(1, 0, 0, 1, 0, 0)
      pen.beginPath()
      pen.rect(x, y, cell.w, cell.h)
      pen.clip()
      pen.setTransform(ratio, 0, 0, ratio, x, y)
      drawDom(pen, item, { origin: item.getBoundingClientRect(), onStale: late })
      pen.restore()
      if (face && was) [face.style.scale, face.style.opacity, face.style.translate] = [was[0]!, was[1]!, was[2]!]
    })
    version++
    stale = false
    return true
  }

  const show = (on: boolean) => {
    if (on === ready) return
    ready = on
    frame.toggleAttribute('data-glass-carousel-bent', on)
  }
  const gone = () => {
    for (const side of sides) if (side.gl.isContextLost()) side.made = null
    show(false)
  }
  const back = () => {
    for (const side of sides) {
      if (side.made || side.gl.isContextLost()) continue
      side.made = buildBend(side.gl)
      side.version = -1
    }
    stale = true
    again()
  }
  for (const { canvas } of sides) {
    canvas.addEventListener('webglcontextlost', gone)
    canvas.addEventListener('webglcontextrestored', back)
  }

  const paint = (items: HTMLElement[], slides: Bent[]) => {
    if (dead || sides.some((side) => !side.made)) return false
    if (!items.length || items.length > BENT) return false
    const box = viewport.getBoundingClientRect()
    const outer = frame.getBoundingClientRect()
    const slide = slides[0]
    const [along, across, length] = vertical ? [box.height, box.width, slide?.h] : [box.width, box.height, slide?.w]
    if (!along || !length) return false
    if (stale && !picture(items)) return false
    const { push, reach, swell, swellReach, bow, depth: reaches, split } = tuned()
    const full = Math.max(1, reach * reaches * length)
    const room = Math.max(0, Math.floor((along - length) / 2))
    const now = Math.min(Math.round(full), room)
    if (now < 8) return false
    const bent = Math.round(now * (1 - MEET))
    const by = bent / full
    const pad = Math.max(16, Math.ceil((across * swell) / 2) + 2)
    if (now !== depth || pad !== room2 || !ready) {
      depth = now
      room2 = pad
      frame.style.setProperty('--glass-carousel-bend', `${bent}px`)
      frame.style.setProperty('--glass-carousel-meet', `${now}px`)
      frame.style.setProperty('--glass-carousel-pad', `${pad}px`)
    }
    sides.forEach((side, n) => {
      const { canvas, gl, made } = side
      if (!made) return
      const { at } = made
      const deep = Math.round(now * ratio)
      const wide = Math.round((across + pad * 2) * ratio)
      const [w, h] = vertical ? [wide, deep] : [deep, wide]
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        canvas.style.width = `${w / ratio}px`
        canvas.style.height = `${h / ratio}px`
      }
      gl.viewport(0, 0, w, h)
      const x = n === 0 ? 0 : along - now
      const [left, top] = vertical ? [-pad, x] : [x, -pad]
      canvas.style.left = `${box.left - outer.left + left}px`
      canvas.style.top = `${box.top - outer.top + top}px`
      if (side.version !== version) {
        side.version = version
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet)
        gl.generateMipmap(gl.TEXTURE_2D)
      }
      gl.uniform2f(at.uOrigin, left, top)
      gl.uniform2f(at.uWindow, along, across)
      gl.uniform1f(at.uTurn, vertical ? 1 : 0)
      gl.uniform2f(at.uAtlas, sheet.width, sheet.height)
      gl.uniform2f(at.uCell, cell.w, cell.h)
      gl.uniform1f(at.uRatio, ratio)
      gl.uniform1f(at.uCanvas, h)
      gl.uniform1f(at.uDepth, bent)
      gl.uniform1f(at.uMeet, now)
      gl.uniform1f(at.uPush, push * length * by)
      gl.uniform1f(at.uReach, reach * length * by)
      gl.uniform1f(at.uSwell, swell)
      gl.uniform1f(at.uSwellReach, swellReach * length * by)
      gl.uniform1f(at.uBow, bow)
      gl.uniform1f(at.uSplit, split)
      gl.uniform1f(at.uCols, cols)
      gl.uniform1i(at.uCount, slides.length)
      gl.uniform4fv(at.uBox, slides.flatMap((b) => [b.x + b.w / 2 - box.left, b.y + b.h / 2 - box.top, (b.w * b.scale) / 2, (b.h * b.scale) / 2]))
      gl.uniform2fv(at.uLook, slides.flatMap((b, i) => [b.opacity, i]))
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    })
    return true
  }

  return {
    retake: () => (stale = true),
    draw(items: HTMLElement[], slides: Bent[]) {
      const drawn = paint(items, slides)
      show(drawn)
      return drawn
    },
    remove() {
      show(false)
      dead = true
      for (const { canvas } of sides) {
        canvas.removeEventListener('webglcontextlost', gone)
        canvas.removeEventListener('webglcontextrestored', back)
      }
      free()
    },
  }
}

export function GlassCarouselSlides({ children, className = '', contentClassName = '', fade = true, bend = false, ...rest }: GlassCarouselSlidesProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const startRef = useRef<HTMLCanvasElement>(null)
  const endRef = useRef<HTMLCanvasElement>(null)
  const tuned = useRef(CAROUSEL.bend)
  tuned.current = typeof bend === 'object' ? { ...CAROUSEL.bend, ...bend } : CAROUSEL.bend
  const redraw = useRef<(() => void) | null>(null)
  const numbers = JSON.stringify(tuned.current)
  useEffect(() => redraw.current?.(), [numbers])
  const bent = !!bend
  const ends = fade && typeof fade === 'object' ? fade : null
  const { controller, vertical } = useContext(Shared)
  const edge = ends?.edge || (vertical ? CAROUSEL.edge.replace(/cqw/g, 'cqh') : CAROUSEL.edge)
  const blur = typeof ends?.blur === 'number' ? Math.max(0, ends.blur) : CAROUSEL.blur

  useEffect(() => {
    const viewport = viewportRef.current
    const content = contentRef.current
    const root = viewport?.closest<HTMLElement>('[data-glass-carousel]')
    if (!viewport || !content || !root) return
    let frame = 0
    let until = 0
    let live = true
    let down: { x: number; y: number } | null = null
    const glass = bent && frameRef.current && startRef.current && endRef.current ? createBend(frameRef.current, viewport, [startRef.current, endRef.current], () => tuned.current, () => touch(), vertical) : null

    const slides = () => Array.from(content.querySelectorAll<HTMLElement>(':scope > [data-glass-carousel-item]'))

    let shift = 0
    let shiftSpeed = 0
    let gap = 0
    let gapSpeed = 0
    let gliding = false
    let aim = -1
    let before: number[] = []
    let wasMode: 'rest' | 'held' | 'spring' = 'rest'
    let pressed = false
    let dragged = false
    let last = 0
    const free = viewport.style.scrollSnapType === 'none'
    const ease = (x: number, v: number, dt: number): [number, number] => {
      const w = CAROUSEL.glide
      const c = v + w * x
      const fall = Math.exp(-w * dt)
      return [(x + c * dt) * fall, (v - w * c * dt) * fall]
    }
    const glide = (boxes: DOMRect[], middle: number) => {
      const now = performance.now()
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0
      last = now
      const holding = pressed || viewport.hasAttribute('data-dragging')
      if (viewport.hasAttribute('data-dragging')) dragged = true
      const mode = holding ? 'held' : !free && viewport.style.scrollSnapType === 'none' ? 'spring' : 'rest'
      const offs = boxes.map((r) => (vertical ? r.top + r.height / 2 : r.left + r.width / 2) - middle)
      const page = controller.getPage() - 1
      const off = offs[page] ?? 0
      if (mode === 'spring' && (wasMode !== 'spring' || page !== aim)) {
        if (wasMode !== 'spring') gliding = wasMode === 'rest' || !dragged
        gap = (before[page] ?? off) + shift
        gapSpeed = shiftSpeed
        aim = page
      }
      before = offs
      if (mode === 'held' && wasMode !== 'held') dragged = false
      if (mode === 'held') {
        shiftSpeed = 0
      } else if (mode === 'spring' && gliding) {
        ;[gap, gapSpeed] = ease(gap, gapSpeed, dt)
        shift = gap - off
        shiftSpeed = gapSpeed
      } else {
        ;[shift, shiftSpeed] = ease(shift, shiftSpeed, dt)
        if (Math.abs(shift) < 0.05 && Math.abs(shiftSpeed) < 1) shift = shiftSpeed = 0
      }
      if (mode === 'rest' && shift === 0) last = 0
      wasMode = mode
      return shift
    }
    const glides = () => shift !== 0 || shiftSpeed !== 0

    const place = () => {
      const items = slides()
      if (!items.length) return
      const box = viewport.getBoundingClientRect()
      if (!(vertical ? box.height : box.width)) return
      const middle = vertical ? box.top + box.height / 2 : box.left + box.width / 2
      const gaps = getComputedStyle(content)
      const between = parseFloat(vertical ? gaps.rowGap : gaps.columnGap) || 0
      const boxes = items.map((item) => item.getBoundingClientRect())
      const by = glide(boxes, middle)
      const bentList = boxes.map((r): Bent => {
        const [from, size] = vertical ? [r.top, r.height] : [r.left, r.width]
        const far = Math.min(1, Math.abs((from + by + size / 2 - middle) / (size + between || 1)))
        return { x: vertical ? r.left : r.left + by, y: vertical ? r.top + by : r.top, w: r.width, h: r.height, scale: 1 - (1 - CAROUSEL.scale) * far, opacity: 1 - (1 - CAROUSEL.dim) * far }
      })
      const slid = by ? (vertical ? `0 ${by.toFixed(2)}px` : `${by.toFixed(2)}px 0`) : ''
      items.forEach((item, i) => {
        const face = item.firstElementChild as HTMLElement | null
        const b = bentList[i]
        if (!face || !b) return
        face.style.scale = b.scale.toFixed(4)
        face.style.opacity = b.opacity.toFixed(4)
        if (face.style.translate !== slid) face.style.translate = slid
      })
      glass?.draw(items, bentList)
    }
    const step = () => {
      place()
      frame = performance.now() < until || glides() ? requestAnimationFrame(step) : 0
    }
    const touch = () => {
      if (!live) return
      until = performance.now() + CAROUSEL.watch
      if (!frame) frame = requestAnimationFrame(step)
    }

    const onDown = (e: PointerEvent) => {
      down = { x: e.clientX, y: e.clientY }
      pressed = true
      touch()
    }
    const onUp = () => {
      pressed = false
      touch()
    }
    const onMove = (e: PointerEvent) => {
      if (e.buttons) touch()
    }
    const onClick = (e: MouseEvent) => {
      const from = down
      down = null
      if (!from || Math.hypot(e.clientX - from.x, e.clientY - from.y) > CAROUSEL.slop) return
      const hit = slides().findIndex((item) => {
        const r = item.getBoundingClientRect()
        return vertical ? e.clientY >= r.top + shift && e.clientY <= r.bottom + shift : e.clientX >= r.left + shift && e.clientX <= r.right + shift
      })
      if (hit >= 0 && hit + 1 !== controller.getPage()) controller.setPage(hit + 1)
    }
    viewport.addEventListener('scroll', touch, { passive: true })
    viewport.addEventListener('pointerdown', onDown, { passive: true })
    viewport.addEventListener('pointermove', onMove, { passive: true })
    viewport.addEventListener('click', onClick)
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('pointercancel', onUp, { passive: true })
    const moved = new MutationObserver(() => {
      place()
      touch()
    })
    moved.observe(root, { attributes: true, attributeFilter: ['style'] })
    moved.observe(content, { attributes: true, attributeFilter: ['style'] })
    const grown = new MutationObserver(() => {
      glass?.retake()
      touch()
    })
    grown.observe(content, { childList: true, subtree: true })
    const sizeOf = () => {
      const r = viewport.getBoundingClientRect()
      return `${r.width} ${r.height}`
    }
    let size = sizeOf()
    const sized = new ResizeObserver(() => {
      const next = sizeOf()
      if (next === size) return
      size = next
      glass?.retake()
      touch()
    })
    sized.observe(viewport)
    const written = new MutationObserver(() => {
      glass?.retake()
      touch()
    })
    if (glass) {
      written.observe(content, { characterData: true, subtree: true })
      written.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] })
      if (document.fonts && document.fonts.status !== 'loaded')
        document.fonts.ready.then(() => {
          glass.retake()
          touch()
        })
    }
    place()
    touch()
    redraw.current = () => {
      place()
      touch()
    }

    return () => {
      live = false
      redraw.current = null
      cancelAnimationFrame(frame)
      viewport.removeEventListener('scroll', touch)
      viewport.removeEventListener('pointerdown', onDown)
      viewport.removeEventListener('pointermove', onMove)
      viewport.removeEventListener('click', onClick)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      moved.disconnect()
      grown.disconnect()
      sized.disconnect()
      written.disconnect()
      glass?.remove()
    }
  }, [controller, bent, vertical])

  const pad = bent ? 'var(--glass-carousel-pad, 1rem)' : '1rem'
  const room = fade && blur > 0 ? `max(${pad}, ${Math.ceil(blur * 2.5)}px)` : pad
  const roomy = !!fade || bent
  return (
    <div
      ref={frameRef}
      data-glass-carousel-frame=""
      className={`relative min-w-0 ${vertical ? 'h-full flex-1' : ''} ${roomy ? 'pointer-events-none' : ''}`}
      style={
        roomy
          ? { ...(fade ? { maskImage: fadeOf(edge, vertical), WebkitMaskImage: fadeOf(edge, vertical) } : null), ...(vertical ? { marginInline: `calc(${room} * -1)`, paddingInline: room } : { marginBlock: `calc(${room} * -1)`, paddingBlock: room }) }
          : undefined
      }
    >
      <CarouselViewport
        ref={viewportRef}
        data-glass-carousel-window={bent ? '' : undefined}
        className={`pointer-events-auto relative min-w-0 cursor-grab rounded-[20px] [scrollbar-width:none] data-dragging:cursor-grabbing [&::-webkit-scrollbar]:hidden ${vertical ? 'h-full' : ''} ${className}`}
        {...rest}
      >
        <CarouselContent ref={contentRef} className={`flex gap-4 select-none ${vertical ? `w-full flex-col ${ROOM_UPRIGHT}` : `w-max ${ROOM}`} ${contentClassName}`}>
          {children}
        </CarouselContent>
      </CarouselViewport>
      {bent && <canvas ref={startRef} aria-hidden data-glass-carousel-glass="" className="pointer-events-none absolute" />}
      {bent && <canvas ref={endRef} aria-hidden data-glass-carousel-glass="" className="pointer-events-none absolute" />}
      {fade && blur > 0 && <Blur side={vertical ? 'top' : 'left'} edge={edge} blur={blur} />}
      {fade && blur > 0 && <Blur side={vertical ? 'bottom' : 'right'} edge={edge} blur={blur} />}
    </div>
  )
}

export function GlassCarouselItem({ children, className = '', ...rest }: GlassCarouselItemProps) {
  const { vertical } = useContext(Shared)
  return (
    <CarouselItem data-glass-carousel-item="" className={`${vertical ? 'min-h-0' : 'min-w-0'} shrink-0 grow-0 basis-(--glass-carousel-slide) ${className}`} {...rest}>
      {(state) => (
        <div data-glass-carousel-face="" className="size-full">
          {typeof children === 'function' ? children(state) : children}
        </div>
      )}
    </CarouselItem>
  )
}

const COLUMN = 'relative z-[1] flex shrink-0 flex-col items-center justify-center gap-2 self-center [@container(max-height:340px)]:gap-1'

export function GlassCarouselControls({ children, className = '', ...rest }: GlassCarouselControlsProps) {
  const { rotates, vertical } = useContext(Shared)
  if (vertical && children != null)
    return (
      <Arrives vertical data-glass-carousel-controls="" className={`${COLUMN} ${className}`} {...rest}>
        {children}
      </Arrives>
    )
  if (vertical)
    return (
      <>
        <Arrives vertical data-glass-carousel-controls="" className={`${COLUMN} -order-1 ${className}`} {...rest}>
          {rotates && <GlassCarouselPlay />}
          <GlassCarouselIndicators />
        </Arrives>
        <Arrives vertical steps data-glass-carousel-controls="" className={`${COLUMN} ${className}`} {...rest}>
          <GlassCarouselPrevious />
          <GlassCarouselNext />
        </Arrives>
      </>
    )
  const row = `relative z-[1] mx-auto flex w-fit max-w-full min-w-[var(--glass-carousel-slide)] items-center gap-2 @max-[340px]:min-w-[min(100cqw,calc(var(--glass-carousel-slide)+16px))] @max-[340px]:gap-1 ${className}`
  if (children != null)
    return (
      <Arrives data-glass-carousel-controls="" className={row} {...rest}>
        {children}
      </Arrives>
    )
  return (
    <div data-glass-carousel-controls="" className={row} {...rest}>
      <Arrives className="flex shrink-0 items-center gap-2 @max-[340px]:gap-1">
        {rotates && <GlassCarouselPlay />}
        <GlassCarouselIndicators />
      </Arrives>
      <Arrives steps className="relative ms-auto flex shrink-0 gap-2 @max-[340px]:gap-1">
        <GlassCarouselPrevious />
        <GlassCarouselNext />
      </Arrives>
    </div>
  )
}

function Arrives({ vertical = false, steps = false, children, ...rest }: { vertical?: boolean; steps?: boolean } & ComponentProps<'div'>) {
  const ref = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState<'merged' | 'apart' | 'done'>('merged')
  const BODY = steps ? '[data-glass-carousel-twin]' : '[role=tablist][data-glass-host]'
  const [buds, setBuds] = useState(true)
  const budding = useRef(buds)
  useLayoutEffect(() => {
    const before = ref.current?.querySelector('[role=tablist][data-glass-host]')?.previousElementSibling
    budding.current = steps ? ref.current?.querySelectorAll('[data-glass-carousel-step]').length === 2 : !!before?.hasAttribute('data-glass-carousel-play')
    setBuds(budding.current)
  }, [steps, children])
  const over = useRef(false)
  useEffect(() => {
    const column = ref.current
    if (!column || over.current) return
    let stop: (() => void) | undefined
    let timer = 0
    let begun = false
    const clear = () => {
      column.style.translate = column.style.opacity = column.style.transition = ''
    }
    const done = () => {
      over.current = true
      clear()
      column.removeAttribute('data-glass-carousel-arriving')
      const pill = column.querySelector<HTMLElement>(BODY)
      const drop = pill?.querySelector<HTMLElement>(':scope > [data-glass-drop]')
      if (steps && pill) pill.style.visibility = 'hidden'
      if (drop) drop.style.visibility = 'hidden'
      drop?.removeAttribute('data-glass-drop')
      column.removeAttribute('data-glass-carousel-buds')
      for (const host of column.querySelectorAll('[data-glass-host]')) host.dispatchEvent(new Event('glass-measure'))
      setStage('done')
      window.clearTimeout(timer)
      const tell = (more: number) => {
        for (const host of column.querySelectorAll('[data-glass-host]')) host.dispatchEvent(new Event('glass-measure'))
        if (more > 0) timer = window.setTimeout(tell, 240, more - 1)
      }
      timer = window.setTimeout(tell, 240, 1)
    }
    const begin = () => {
      if (begun) return
      begun = true
      seen.disconnect()
      const engine = getGlassEngine()
      if (!engine || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setStage('done')
        column.style.transition = 'opacity 300ms ease'
        column.style.opacity = '1'
        timer = window.setTimeout(done, 320)
        return
      }
      const { rise, spring, part } = CAROUSEL.arrive
      const bud = budding.current
      const up: Spring = { x: 1, v: 0 }
      const body: Spring = { x: 0, v: 0 }
      const out: Spring = { x: 0, v: 0 }
      let parted = !bud
      let clock = 0
      let rested = 0
      const write = () => {
        column.style.translate = `0 ${(up.x * rise).toFixed(2)}px`
        column.style.opacity = Math.min(1, Math.max(0, (1 - up.x) / 0.6)).toFixed(3)
      }
      write()
      stop = engine.drive((dt) => {
        stepSpring(up, 0, spring, dt)
        write()
        if (!parted && Math.abs(up.x) < part) {
          parted = true
          setStage('apart')
        }
        if (parted && bud) {
          clock += dt
          stepSpring(body, 1, SPRINGS.budBody, dt)
          if (clock >= BUD.wait) stepSpring(out, 1, SPRINGS.budOut, dt)
        }
        const still = (s: Spring, to: number) => Math.abs(s.x - to) < 0.002 && Math.abs(s.v) < 0.02
        const all = still(up, 0) && parted && (!bud || (still(body, 1) && still(out, 1)))
        rested = all ? rested + dt : 0
        if (rested < 0.1) return true
        done()
        return false
      })
      followGlass(column)
    }
    const seen = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && begin(), { threshold: 0.6 })
    seen.observe(column)
    return () => {
      seen.disconnect()
      stop?.()
      window.clearTimeout(timer)
      clear()
    }
  }, [BODY, steps])

  useLayoutEffect(() => {
    const column = ref.current
    const pill = column?.querySelector<HTMLElement>(BODY)
    const drop = pill?.querySelector<HTMLElement>(':scope > [data-glass-drop]')
    const marked = column?.querySelectorAll<HTMLElement>('[data-glass-carousel-step]')
    if (steps && column && pill && marked?.length === 2) {
      const [from, at] = [column.getBoundingClientRect(), marked[1]!.getBoundingClientRect()]
      pill.style.left = `${at.left - from.left - column.clientLeft}px`
      pill.style.top = `${at.top - from.top - column.clientTop}px`
      pill.style.width = `${at.width}px`
      pill.style.height = `${at.height}px`
    }
    const button = steps ? marked?.[0] : pill?.previousElementSibling
    if (pill && drop && button) {
      const [from, at] = [pill.getBoundingClientRect(), button.getBoundingClientRect()]
      drop.style.left = `${at.left - from.left - pill.clientLeft}px`
      drop.style.top = `${at.top - from.top - pill.clientTop}px`
      drop.style.width = `${at.width}px`
      drop.style.height = `${at.height}px`
    }
    pill?.dispatchEvent(new Event('glass-measure'))
  }, [BODY, stage, buds, steps])

  const budsNow = buds && stage !== 'done'
  return (
    <div ref={ref} data-glass-carousel-arriving={stage === 'done' ? undefined : ''} data-glass-carousel-buds={budsNow ? (steps ? 'steps' : 'dots') : undefined} {...rest}>
      <Arrival.Provider value={budsNow && !steps ? stage : 'none'}>{children}</Arrival.Provider>
      {budsNow && steps && <Twin vertical={vertical} droplet={stage} />}
    </div>
  )
}

function Twin({ vertical, droplet }: { vertical: boolean; droplet: GlassDroplet }) {
  return (
    <span
      aria-hidden
      data-glass-host=""
      data-glass-skip=""
      data-glass-carousel-twin=""
      className={`pointer-events-none absolute grid place-items-center rounded-full text-neutral-900 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${vertical ? '[@container(max-height:420px)]:[&_svg]:size-3.5' : '@max-[420px]:[&_svg]:size-3.5'}`}
    >
      <GlassLayer swell={false} droplet={droplet} />
      {chevron(vertical, true)}
      <span data-glass-drop={vertical ? 'above' : 'beside'} className="absolute grid place-items-center rounded-full" style={{ scale: 'var(--glass-drop-size, 1)' }}>
        <span className="grid place-items-center" style={rides()}>
          {chevron(vertical, false)}
        </span>
      </span>
    </span>
  )
}

const PILL =
  'border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900'

export function GlassCarouselIndicators({ className = '', material = 'clear', tint, count, label = (slide) => `Slide ${slide}`, ...rest }: GlassCarouselIndicatorsProps) {
  const { vertical } = useContext(Shared)
  const pillRef = useRef<HTMLDivElement>(null)
  const arrival = useContext(Arrival)
  const [wide, setWide] = useState(48)
  useEffect(() => {
    const el = pillRef.current
    if (!vertical || !el) return
    const read = () => setWide(el.offsetWidth || 48)
    read()
    const sized = new ResizeObserver(read)
    sized.observe(el)
    return () => sized.disconnect()
  }, [vertical])
  const pill = vertical ? 'w-12 flex-col py-3 [@container(max-height:420px)]:w-8 [@container(max-height:420px)]:py-2 [@container(max-height:340px)]:py-1.5' : 'h-12 px-3 @max-[420px]:h-8 @max-[420px]:px-2 @max-[340px]:px-1.5'
  const dot = vertical ? 'w-12 py-2 [@container(max-height:420px)]:w-8 [@container(max-height:420px)]:py-1.5 [@container(max-height:340px)]:py-1' : 'h-12 px-2 @max-[420px]:h-8 @max-[420px]:px-1.5 @max-[340px]:px-1'
  return (
    <CarouselIndicatorGroup ref={pillRef} data-glass-host="" aria-orientation={vertical ? 'vertical' : undefined} className={`flex shrink-0 items-center rounded-full ${pill} ${material === 'clear' ? PILL : ''} ${className}`} {...rest}>
      {(state) => (
        <>
          <GlassLayer material={material} tint={tint} swell={false} droplet={arrival} restHeight={vertical ? wide : undefined} />
          {Array.from({ length: state.pageCount ?? count ?? 0 }, (_, i) => (
            <CarouselIndicator
              key={i}
              page={i + 1}
              aria-label={label(i + 1)}
              data-glass-carousel-dot=""
              data-glass-item=""
              className={`group/glass-carousel-dot grid shrink-0 cursor-pointer place-items-center rounded-full outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-inset ${dot}`}
            >
              <span aria-hidden className={`relative block overflow-hidden rounded-full bg-current/35 group-hover/glass-carousel-dot:bg-current/60 ${vertical ? '' : 'h-2 @max-[420px]:h-1.5'}`}>
                <span data-glass-carousel-fill="" className="absolute inset-0 rounded-[inherit] bg-current" />
              </span>
            </CarouselIndicator>
          ))}
          {arrival !== 'none' && (
            <span
              aria-hidden
              data-glass-skip=""
              data-glass-drop={vertical ? 'above' : 'beside'}
              className={`pointer-events-none absolute grid place-items-center rounded-full ${vertical ? '[@container(max-height:420px)]:[&_svg]:size-3.5' : '@max-[420px]:[&_svg]:size-3.5'}`}
              style={{ scale: 'var(--glass-drop-size, 1)' }}
            >
              <span className="grid place-items-center" style={rides()}>
                <span data-glass-carousel-bud-play="">{glyph(PLAY, 18)}</span>
                <span data-glass-carousel-bud-pause="">{glyph(PAUSE, 18)}</span>
              </span>
            </span>
          )}
        </>
      )}
    </CarouselIndicatorGroup>
  )
}

const DISC = 'size-12! px-0! @max-[420px]:size-8! @max-[420px]:[&_svg]:size-3.5 [-webkit-tap-highlight-color:transparent]'
const DISC_UPRIGHT = 'size-12! px-0! [@container(max-height:420px)]:size-8! [@container(max-height:420px)]:[&_svg]:size-3.5 [-webkit-tap-highlight-color:transparent]'

const icon = (path: string, size: number) => (
  <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" style={{ width: size, height: size }} className="pointer-events-none">
    <path d={path} />
  </svg>
)

const chevron = (vertical: boolean, after: boolean) =>
  vertical ? icon(after ? 'm6 9 6 6 6-6' : 'm18 15-6-6-6 6', 18) : <span className="inline-flex rtl:-scale-x-100">{icon(after ? 'm9 18 6-6-6-6' : 'm15 18-6-6 6-6', 18)}</span>

const OVER = 'z-[1]'

const rides = (): CSSProperties => {
  const { from, to, scale, blur } = CAROUSEL.arrive.icon
  const focus = `clamp(0, (var(--glass-drop-out, 1) - ${from}) / ${to - from}, 1)`
  return { opacity: focus, scale: `calc(${scale} + ${1 - scale} * ${focus})`, filter: `blur(calc((1 - ${focus}) * ${blur}px))` }
}

const PLAY = ['M18.8906 12.846C18.5371 14.189 16.8667 15.138 13.5257 17.0361C10.296 18.8709 8.6812 19.7884 7.37983 19.4196C6.8418 19.2671 6.35159 18.9776 5.95624 18.5787C5 17.6139 5 15.7426 5 12C5 8.2574 5 6.3861 5.95624 5.42132C6.35159 5.02245 6.8418 4.73288 7.37983 4.58042C8.6812 4.21165 10.296 5.12907 13.5257 6.96393C16.8667 8.86197 18.5371 9.811 18.8906 11.154C19.0365 11.7084 19.0365 12.2916 18.8906 12.846Z']
const PAUSE = [
  'M4 7C4 5.58579 4 4.87868 4.43934 4.43934C4.87868 4 5.58579 4 7 4C8.41421 4 9.12132 4 9.56066 4.43934C10 4.87868 10 5.58579 10 7V17C10 18.4142 10 19.1213 9.56066 19.5607C9.12132 20 8.41421 20 7 20C5.58579 20 4.87868 20 4.43934 19.5607C4 19.1213 4 18.4142 4 17V7Z',
  'M14 7C14 5.58579 14 4.87868 14.4393 4.43934C14.8787 4 15.5858 4 17 4C18.4142 4 19.1213 4 19.5607 4.43934C20 4.87868 20 5.58579 20 7V17C20 18.4142 20 19.1213 19.5607 19.5607C19.1213 20 18.4142 20 17 20C15.5858 20 14.8787 20 14.4393 19.5607C14 19.1213 14 18.4142 14 17V7Z',
]
const glyph = (paths: string[], size: number) => (
  <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ width: size, height: size }} className="pointer-events-none">
    {paths.map((d) => <path key={d} d={d} />)}
  </svg>
)

export function GlassCarouselPlay({ className = '', material, tint, labels = { play: 'Start slide rotation', pause: 'Pause slide rotation' }, ...rest }: GlassCarouselPlayProps) {
  const { vertical } = useContext(Shared)
  return (
    <CarouselPlayToggle
      {...rest}
      render={(props, state) => (
        <GlassButton
          {...props}
          data-glass-carousel-play=""
          size="lg"
          material={material}
          tint={tint}
          aria-label={state.playing ? labels.pause : labels.play}
          className={`${vertical ? `${DISC_UPRIGHT} ${OVER}` : DISC} ${className}`}
        >
          {state.playing ? glyph(PAUSE, 18) : glyph(PLAY, 18)}
        </GlassButton>
      )}
    />
  )
}

export function GlassCarouselPrevious({ children, className = '', material, tint, ...rest }: GlassCarouselStepProps) {
  const { vertical } = useContext(Shared)
  return (
    <CarouselPrevious
      aria-label="Previous slide"
      {...rest}
      render={(props) => (
        <GlassButton {...props} data-glass-carousel-step="" size="lg" material={material} tint={tint} className={`${vertical ? `${DISC_UPRIGHT} ${OVER}` : DISC} ${className}`}>
          {children ?? chevron(vertical, false)}
        </GlassButton>
      )}
    />
  )
}

export function GlassCarouselNext({ children, className = '', material, tint, ...rest }: GlassCarouselStepProps) {
  const { vertical } = useContext(Shared)
  return (
    <CarouselNext
      aria-label="Next slide"
      {...rest}
      render={(props) => (
        <GlassButton {...props} data-glass-carousel-step="" size="lg" material={material} tint={tint} className={`${vertical ? DISC_UPRIGHT : DISC} ${className}`}>
          {children ?? chevron(vertical, true)}
        </GlassButton>
      )}
    />
  )
}

export default GlassCarousel
