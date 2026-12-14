import { useEffect, useRef } from 'react'
import { usePointerFine, useReducedMotion } from '../hooks/useReducedMotion'

/** Anel que segue o cursor com atraso e cresce sobre links e botões. Só em desktop. */
export function Cursor() {
  const fino = usePointerFine()
  const reduz = useReducedMotion()
  const anel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!fino || reduz) return
    const el = anel.current
    if (!el) return
    const p = { x: -100, y: -100, ax: -100, ay: -100 }
    let escala = 1
    let alvoEscala = 1
    let raf = 0
    const tick = () => {
      p.x += (p.ax - p.x) * 0.2
      p.y += (p.ay - p.y) * 0.2
      escala += (alvoEscala - escala) * 0.2
      el.style.transform = `translate3d(${p.x - 16}px, ${p.y - 16}px, 0) scale(${escala})`
      raf = requestAnimationFrame(tick)
    }
    const mover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      p.ax = e.clientX
      p.ay = e.clientY
      const alvo = (e.target as Element | null)?.closest?.('a, button, [role="option"], [role="radio"]')
      alvoEscala = alvo ? 1.8 : 1
      el.style.opacity = '1'
    }
    const sair = () => (el.style.opacity = '0')
    window.addEventListener('pointermove', mover, { passive: true })
    document.documentElement.addEventListener('pointerleave', sair)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', mover)
      document.documentElement.removeEventListener('pointerleave', sair)
    }
  }, [fino, reduz])

  if (!fino || reduz) return null
  return (
    <div
      ref={anel}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] size-8 rounded-full border border-accent opacity-0 mix-blend-difference transition-opacity duration-300"
    />
  )
}
