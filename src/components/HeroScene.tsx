import { useEffect, useRef, type RefObject } from 'react'
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, Mesh, NormalBlending, PerspectiveCamera,
  PlaneGeometry, Points, Scene, ShaderMaterial, Vector2, WebGLRenderer,
} from 'three'
import type { Theme } from '../lib/state'

const POINT_VERTEX = /* glsl */ `
  attribute vec3 aStart;
  attribute vec2 aSeed;
  uniform float uTime, uForm, uWarp, uSize, uRadius, uSpan, uDepth;
  uniform vec2 uMouse;
  varying float vX;
  varying float vAlpha;
  varying float vLight;
  void main() {
    float t = clamp(uForm * 1.7 - aSeed.x * 0.7, 0.0, 1.0);
    t = 1.0 - pow(1.0 - t, 4.0);
    vec3 p = mix(aStart, position, t);
    float loose = step(0.93, aSeed.y);
    float breathe = mix(1.3, 26.0, loose);
    p.x += sin(uTime * 0.7 + aSeed.x * 40.0) * breathe;
    p.y += cos(uTime * 0.6 + aSeed.y * 50.0) * breathe;
    p.z += sin(uTime * 0.9 + aSeed.x * 21.0 + position.x * 0.006) * 15.0;
    vec2 away = p.xy - uMouse;
    // A bright band crosses the digits every few seconds; the back of the extrusion stays darker.
    float band = position.x + position.y * 0.6 - (fract(uTime * 0.13) * 2.6 - 1.3) * uSpan;
    vLight = 0.62 + 0.38 * smoothstep(-uDepth, 0.0, position.z) + exp(-band * band / (uSpan * uSpan * 0.012)) * 1.1;
    float d = length(away);
    float push = smoothstep(uRadius, 0.0, d);
    p.xy += normalize(away + 0.001) * push * uRadius * 0.62;
    p.z += push * 130.0 * aSeed.x;
    float w = uWarp * uWarp;
    p.z += w * (500.0 + aSeed.x * 2200.0);
    p.xy *= 1.0 + w * aSeed.y * 1.8;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.65 + aSeed.y * 0.8 + push) * (projectionMatrix[1][1] / -mv.z);
    vX = aSeed.x * 0.1 + uv.x * 0.95;
    vAlpha = mix(0.45 + 0.55 * t, 0.5, loose) * (0.8 + 0.2 * sin(uTime * 2.2 + aSeed.x * 60.0));
  }
`
const POINT_FRAGMENT = /* glsl */ `
  uniform vec3 uA, uB, uC, uShine;
  uniform float uOpacity;
  varying float vX;
  varying float vAlpha;
  varying float vLight;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.12, d);
    if (a < 0.02) discard;
    vec3 col = vX < 0.5 ? mix(uA, uB, vX * 2.0) : mix(uB, uC, vX * 2.0 - 1.0);
    col = mix(col, uShine, clamp(vLight - 1.0, 0.0, 0.7));
    gl_FragColor = vec4(col * min(vLight, 1.0), a * vAlpha * uOpacity);
  }
`
const GRID_VERTEX = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`
const GRID_FRAGMENT = /* glsl */ `
  uniform float uTime, uWarp, uOpacity;
  uniform vec3 uA, uC;
  uniform vec2 uMouse;
  varying vec3 vWorld;
  void main() {
    vec2 q = vec2(vWorld.x, vWorld.z - uTime * 34.0 - uWarp * 900.0) / 92.0;
    vec2 f = abs(fract(q - 0.5) - 0.5) / fwidth(q);
    float line = 1.0 - min(min(f.x, f.y) / 1.3, 1.0);
    float far = smoothstep(-2300.0, -100.0, vWorld.z);
    float side = smoothstep(1700.0, 200.0, abs(vWorld.x));
    float near = smoothstep(420.0, 0.0, abs(vWorld.x - uMouse.x));
    vec3 col = mix(uA, uC, smoothstep(-900.0, 900.0, vWorld.x));
    gl_FragColor = vec4(col, line * far * side * uOpacity * (0.6 + near * 0.8));
  }
`

const COLOURS = {
  dark: ['#35e0ff', '#4a7dff', '#a566ff'],
  light: ['#0597c4', '#234dff', '#7a26f0'],
} as const

interface Props {
  /** The DOM headline. The particles are sampled from its exact glyph positions. */
  yearRef: RefObject<HTMLElement | null>
  theme: Theme
  /** Increment to fly the camera through the digits. */
  warp: number
  onReady: () => void
}

/** Finds the pixels covered by each digit group, relative to the canvas. */
function sampleDigits(year: HTMLElement, host: DOMRect, count: number) {
  const scale = 0.5
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.ceil(host.width * scale))
  c.height = Math.max(1, Math.ceil(host.height * scale))
  const g = c.getContext('2d', { willReadFrequently: true })!
  const size = parseFloat(getComputedStyle(year).fontSize)
  g.scale(scale, scale)
  g.font = `900 expanded ${size}px "Archivo Variable", sans-serif`
  for (const span of year.querySelectorAll('span')) {
    const range = document.createRange()
    range.selectNodeContents(span)
    const r = range.getBoundingClientRect()
    const m = g.measureText(span.textContent ?? '')
    const ascent = m.fontBoundingBoxAscent
    const natural = ascent + m.fontBoundingBoxDescent
    g.fillText(span.textContent ?? '', r.left - host.left, r.top - host.top + (r.height - natural) / 2 + ascent)
  }
  const data = g.getImageData(0, 0, c.width, c.height).data
  const hits: number[] = []
  for (let i = 3, n = 0; i < data.length; i += 4, n++) if (data[i] > 130) hits.push(n)
  const out: [number, number][] = []
  for (let i = 0; i < count && hits.length; i++) {
    const n = hits[Math.floor(Math.random() * hits.length)]
    out.push([((n % c.width) + Math.random()) / scale, (Math.floor(n / c.width) + Math.random()) / scale])
  }
  return out
}

export default function HeroScene({ yearRef, theme, warp, onReady }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const themeRef = useRef<(t: Theme) => void>(() => {})
  const warpRef = useRef<() => void>(() => {})

  useEffect(() => {
    const host = hostRef.current!
    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' })
    } catch {
      return // No WebGL: the DOM headline stays fully visible.
    }
    const phone = window.innerWidth < 700
    const dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.75 : 2)
    renderer.setPixelRatio(dpr)
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'
    host.appendChild(renderer.domElement)

    const scene = new Scene()
    const camera = new PerspectiveCamera(50, 1, 1, 8000)
    const a = { value: new Color() }
    const b = { value: new Color() }
    const c = { value: new Color() }
    const uShine = { value: new Color('#ffffff') }
    const uTime = { value: 0 }
    const uWarp = { value: 0 }
    const uMouse = { value: new Vector2(-9999, -9999) }
    const pointMaterial = new ShaderMaterial({
      vertexShader: POINT_VERTEX, fragmentShader: POINT_FRAGMENT, transparent: true, depthTest: false, depthWrite: false,
      uniforms: { uTime, uWarp, uMouse, uForm: { value: 0 }, uSize: { value: 1 }, uRadius: { value: phone ? 60 : 120 }, uOpacity: { value: 1 }, uSpan: { value: 1000 }, uDepth: { value: 60 }, uShine, uA: a, uB: b, uC: c },
    })
    const gridMaterial = new ShaderMaterial({
      vertexShader: GRID_VERTEX, fragmentShader: GRID_FRAGMENT, transparent: true, depthTest: false, depthWrite: false,
      uniforms: { uTime, uWarp, uMouse, uOpacity: { value: 0.5 }, uA: a, uC: c },
    })
    const gridGeometry = new PlaneGeometry(4200, 4200)
    gridGeometry.rotateX(-Math.PI / 2)
    const grid = new Mesh(gridGeometry, gridMaterial)
    grid.renderOrder = 0
    const points = new Points(new BufferGeometry(), pointMaterial)
    points.frustumCulled = false
    points.renderOrder = 1
    scene.add(grid, points)

    let W = 0
    let H = 0
    let distance = 1
    const target = new Vector2(-9999, -9999)
    const tilt = new Vector2()

    const build = () => {
      const rect = host.getBoundingClientRect()
      if (!rect.width || !rect.height || !yearRef.current) return
      W = rect.width
      H = rect.height
      renderer.setSize(W, H, false)
      camera.aspect = W / H
      distance = H / 2 / Math.tan((25 * Math.PI) / 180)
      camera.position.set(0, 0, distance)
      camera.updateProjectionMatrix()
      grid.position.set(0, -H * 0.4, distance - 2100)
      const count = phone ? 11000 : 32000
      const digits = sampleDigits(yearRef.current, rect, count)
      const n = digits.length
      const fontSize = parseFloat(getComputedStyle(yearRef.current).fontSize)
      const depth = fontSize * 0.2
      pointMaterial.uniforms.uDepth.value = depth
      pointMaterial.uniforms.uSpan.value = W / 2
      const pos = new Float32Array(n * 3)
      const start = new Float32Array(n * 3)
      const seed = new Float32Array(n * 2)
      const uv = new Float32Array(n * 2)
      digits.forEach(([x, y], i) => {
        // Half the points sit on the front face, the rest fill the depth behind it.
        pos.set([x - W / 2, H / 2 - y, i % 2 ? 0 : -Math.random() * depth], i * 3)
        const angle = Math.random() * Math.PI * 2
        const radius = (0.4 + Math.random()) * Math.max(W, H)
        start.set([Math.cos(angle) * radius, Math.sin(angle) * radius, (Math.random() - 0.7) * 1400], i * 3)
        seed.set([Math.random(), Math.random()], i * 2)
        uv.set([x / W, y / H], i * 2)
      })
      const geometry = new BufferGeometry()
      geometry.setAttribute('position', new BufferAttribute(pos, 3))
      geometry.setAttribute('aStart', new BufferAttribute(start, 3))
      geometry.setAttribute('aSeed', new BufferAttribute(seed, 2))
      geometry.setAttribute('uv', new BufferAttribute(uv, 2))
      points.geometry.dispose()
      points.geometry = geometry
      // gl_PointSize = uSize * projection / depth, so this is a size in CSS pixels at z = 0.
      pointMaterial.uniforms.uSize.value = Math.max(2, fontSize / 105) * dpr * (H / 2)
    }

    themeRef.current = (t) => {
      const [x, y, z] = COLOURS[t]
      // Shaders write display values directly, so skip Three's linear conversion.
      a.value.set(x).convertLinearToSRGB()
      b.value.set(y).convertLinearToSRGB()
      c.value.set(z).convertLinearToSRGB()
      uShine.value.set(t === 'dark' ? '#ffffff' : '#00c2ff').convertLinearToSRGB()
      pointMaterial.blending = t === 'dark' ? AdditiveBlending : NormalBlending
      pointMaterial.uniforms.uOpacity.value = t === 'dark' ? 0.85 : 0.9
      gridMaterial.uniforms.uOpacity.value = t === 'dark' ? 0.5 : 0.34
      pointMaterial.needsUpdate = true
    }

    let raf = 0
    let visible = true
    let last = 0
    let elapsed = 0
    let warpAge = -1
    warpRef.current = () => {
      warpAge = 0
    }

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      elapsed += dt
      uTime.value = elapsed
      pointMaterial.uniforms.uForm.value = Math.min(1, elapsed / 2.4)
      uMouse.value.lerp(target, 1 - Math.exp(-9 * dt))
      tilt.x += ((target.x > -9000 ? target.x / W : 0) - tilt.x) * Math.min(1, dt * 3)
      tilt.y += ((target.y > -9000 ? target.y / H : 0) - tilt.y) * Math.min(1, dt * 3)
      points.rotation.set(-tilt.y * 0.2 + Math.sin(elapsed * 0.4) * 0.025, tilt.x * 0.3 + Math.sin(elapsed * 0.3) * 0.05, 0)
      if (warpAge >= 0) {
        warpAge += dt
        // 1.3s out, hold briefly, then re-form out of view.
        uWarp.value = warpAge < 1.3 ? warpAge / 1.3 : Math.max(0, 1 - (warpAge - 2.2) / 1.6)
        if (warpAge > 3.8) {
          warpAge = -1
          uWarp.value = 0
        }
      }
      renderer.render(scene, camera)
      raf = visible ? requestAnimationFrame(frame) : 0
    }
    const start = () => {
      if (raf) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      const x = e.clientX - r.left - W / 2
      const y = H / 2 - (e.clientY - r.top)
      if (target.x < -9000) uMouse.value.set(x, y)
      target.set(x, y)
    }
    const leave = () => {
      target.set(-9999, -9999)
      uMouse.value.set(-9999, -9999)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
    })
    let resizeTimer = 0
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(build, 120)
    })

    let disposed = false
    void document.fonts.load('900 expanded 100px "Archivo Variable"', '2027').then(() => {
      if (disposed) return
      build()
      io.observe(host)
      ro.observe(host)
      start()
      onReady()
    })
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      window.clearTimeout(resizeTimer)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      points.geometry.dispose()
      gridGeometry.dispose()
      pointMaterial.dispose()
      gridMaterial.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [yearRef, onReady])

  useEffect(() => themeRef.current(theme), [theme])
  useEffect(() => {
    if (warp > 0) warpRef.current()
  }, [warp])

  return <div ref={hostRef} aria-hidden className="absolute inset-0" />
}
