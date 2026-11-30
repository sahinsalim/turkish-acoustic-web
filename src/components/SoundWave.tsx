'use client'
import { useEffect, useRef } from 'react'

/**
 * İlk ekran animasyonu: soldan gelen düzensiz gürültü dalgaları ortadaki akustik panele çarpar,
 * sağ tarafta sakin ve düşük genlikli bir dalgaya dönüşür. Hareket azaltma tercihine uyar.
 */
export function SoundWave() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let w = 0
    let h = 0
    let visible = true

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)

    const draw = (t: number) => {
      const time = t / 1000
      ctx.clearRect(0, 0, w, h)
      const mid = h * 0.52
      const panelX = w * 0.56
      const panelW = Math.max(26, w * 0.07)

      // arka plan ızgarası
      ctx.strokeStyle = 'rgba(255,255,255,0.05)'
      ctx.lineWidth = 1
      for (let x = 0; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke() }
      for (let y = 0; y < h; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke() }

      // gürültü dalgaları (sol)
      const layers = [
        { a: 0.26, f: 0.035, s: 2.4, c: 'rgba(224,38,27,0.95)', lw: 2.4 },
        { a: 0.18, f: 0.06, s: -1.7, c: 'rgba(224,38,27,0.45)', lw: 1.6 },
        { a: 0.12, f: 0.11, s: 3.3, c: 'rgba(255,255,255,0.35)', lw: 1.2 },
      ]
      for (const L of layers) {
        ctx.beginPath()
        for (let x = 0; x <= panelX; x += 2) {
          const n = Math.sin(x * L.f + time * L.s) + 0.55 * Math.sin(x * L.f * 2.3 - time * L.s * 1.4) + 0.3 * Math.sin(x * 0.21 + time * 5)
          const env = 0.75 + 0.25 * Math.sin(time * 1.3 + x * 0.004)
          const y = mid + n * h * L.a * 0.5 * env
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = L.c
        ctx.lineWidth = L.lw
        ctx.stroke()
      }

      // akustik panel (piramit sünger kesiti)
      ctx.fillStyle = '#2a2e35'
      ctx.fillRect(panelX, h * 0.12, panelW, h * 0.76)
      ctx.fillStyle = '#3a3f48'
      const teeth = 14
      const th = (h * 0.76) / teeth
      for (let i = 0; i < teeth; i++) {
        const y0 = h * 0.12 + i * th
        ctx.beginPath()
        ctx.moveTo(panelX, y0)
        ctx.lineTo(panelX - panelW * 0.45, y0 + th / 2)
        ctx.lineTo(panelX, y0 + th)
        ctx.closePath()
        ctx.fill()
      }
      // panele çarpma parıltısı
      const glow = ctx.createRadialGradient(panelX, mid, 0, panelX, mid, h * 0.35)
      glow.addColorStop(0, `rgba(224,38,27,${0.22 + 0.08 * Math.sin(time * 3)})`)
      glow.addColorStop(1, 'rgba(224,38,27,0)')
      ctx.fillStyle = glow
      ctx.fillRect(panelX - h * 0.35, mid - h * 0.35, h * 0.7, h * 0.7)

      // sakin dalga (sağ)
      ctx.beginPath()
      const startX = panelX + panelW
      for (let x = startX; x <= w; x += 2) {
        const k = (x - startX) / (w - startX)
        const y = mid + Math.sin(x * 0.03 - time * 1.2) * h * 0.025 * (1 - k * 0.6)
        if (x === startX) ctx.moveTo(x, y); else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'
      ctx.lineWidth = 2
      ctx.stroke()
    }

    const loop = (t: number) => {
      if (visible) draw(t)
      raf = requestAnimationFrame(loop)
    }
    if (reduce) draw(1200)
    else raf = requestAnimationFrame(loop)

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [])

  return <canvas ref={ref} aria-hidden="true" />
}
