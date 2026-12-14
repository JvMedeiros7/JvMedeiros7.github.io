import { useEffect, useRef } from 'react'
import { simbolos } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

type Celula = { x: number; y: number; c: string; fase: number; vel: number; brilho: number }

/**
 * Campo de símbolos de código que pisca ao fundo do topo.
 * Perto do cursor os símbolos acendem e trocam de forma, como uma lanterna.
 * Desenhado em canvas: pausa fora da tela e fica estático com movimento reduzido.
 */
export function SymbolField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduz = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let celulas: Celula[] = []
    let w = 0
    let h = 0
    let cor = '#3d8bff'
    let raf = 0
    let visivel = true
    const mouse = { x: -9999, y: -9999, alvoX: -9999, alvoY: -9999 }

    const lerCor = () => {
      cor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#3d8bff'
    }

    const montar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const passo = w < 640 ? 36 : 46
      const cols = Math.ceil(w / passo)
      const lins = Math.ceil(h / passo)
      celulas = []
      for (let j = 0; j < lins; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i
          celulas.push({
            x: i * passo + passo / 2,
            y: j * passo + passo / 2,
            c: simbolos[(k * 7 + (k >> 3)) % simbolos.length],
            fase: ((k * 37) % 31) / 31 * Math.PI * 2,
            vel: 0.6 + ((k * 13) % 17) / 17,
            brilho: 0,
          })
        }
      }
      ctx.font = `${w < 640 ? 14 : 17}px 'JetBrains Mono', monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
    }

    const desenhar = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = cor
      mouse.x += (mouse.alvoX - mouse.x) * 0.18
      mouse.y += (mouse.alvoY - mouse.y) * 0.18
      const raio = 170
      for (const cel of celulas) {
        const base = 0.08 + 0.4 * (0.5 + 0.5 * Math.sin(t * 0.00125 * cel.vel + cel.fase)) ** 3
        const dx = cel.x - mouse.x
        const dy = cel.y - mouse.y
        const d = Math.sqrt(dx * dx + dy * dy)
        const perto = d < raio ? 1 - d / raio : 0
        cel.brilho += (perto - cel.brilho) * 0.12
        if (perto > 0.55 && Math.random() < 0.04) cel.c = simbolos[Math.floor(Math.random() * simbolos.length)]
        ctx.globalAlpha = Math.min(1, base + cel.brilho * 0.95)
        const escala = 1 + cel.brilho * 0.35
        if (escala > 1.01) {
          ctx.save()
          ctx.translate(cel.x, cel.y)
          ctx.scale(escala, escala)
          ctx.fillText(cel.c, 0, 0)
          ctx.restore()
        } else {
          ctx.fillText(cel.c, cel.x, cel.y)
        }
      }
      ctx.globalAlpha = 1
    }

    const loop = (t: number) => {
      desenhar(t)
      if (visivel) raf = requestAnimationFrame(loop)
    }

    lerCor()
    montar()
    if (reduz) desenhar(0)
    else raf = requestAnimationFrame(loop)

    const ro = new ResizeObserver(() => {
      montar()
      if (reduz) desenhar(0)
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(([e]) => {
      const antes = visivel
      visivel = e.isIntersecting
      if (visivel && !antes && !reduz) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)

    const mover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      mouse.alvoX = e.clientX - r.left
      mouse.alvoY = e.clientY - r.top
      if (mouse.x < -1000) {
        mouse.x = mouse.alvoX
        mouse.y = mouse.alvoY
      }
    }
    const sair = () => {
      mouse.alvoX = -9999
      mouse.alvoY = -9999
    }
    const trocaCor = () => {
      lerCor()
      if (reduz) desenhar(0)
    }
    window.addEventListener('pointermove', mover, { passive: true })
    document.addEventListener('pointerleave', sair)
    window.addEventListener('jv:destaque', trocaCor)
    window.addEventListener('jv:tema', trocaCor)
    document.fonts?.ready.then(() => {
      montar()
      if (reduz) desenhar(0)
    })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', mover)
      document.removeEventListener('pointerleave', sair)
      window.removeEventListener('jv:destaque', trocaCor)
      window.removeEventListener('jv:tema', trocaCor)
    }
  }, [reduz])

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
