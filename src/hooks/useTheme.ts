import { useCallback, useEffect, useState } from 'react'

export type Tema = 'dark' | 'light'

export const DESTAQUES = ['#3d8bff', '#c6ff3d', '#ff5a36'] as const

function temaAtual(): Tema {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function aplicar(t: Tema) {
  document.documentElement.dataset.theme = t
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f3f1ec' : '#0b0b0c')
  try {
    localStorage.setItem('jv-tema', t)
  } catch {
    /* modo privado */
  }
  window.dispatchEvent(new CustomEvent('jv:tema', { detail: t }))
}

export function useTheme() {
  const [tema, setTema] = useState<Tema>(() => (typeof document === 'undefined' ? 'dark' : temaAtual()))

  useEffect(() => {
    const on = () => setTema(temaAtual())
    window.addEventListener('jv:tema', on)
    return () => window.removeEventListener('jv:tema', on)
  }, [])

  /** Alterna o tema; se houver origem (clique), revela o novo tema num círculo a partir dela. */
  const alternar = useCallback((origem?: { x: number; y: number }) => {
    const prox: Tema = temaAtual() === 'dark' ? 'light' : 'dark'
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }

    if (!doc.startViewTransition || reduz) {
      aplicar(prox)
      return
    }
    const x = origem?.x ?? window.innerWidth - 40
    const y = origem?.y ?? 40
    const raio = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const vt = doc.startViewTransition(() => aplicar(prox))
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }, [])

  return { tema, alternar }
}

export function useDestaque() {
  const [cor, setCor] = useState<string>(() =>
    typeof document === 'undefined'
      ? DESTAQUES[0]
      : getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || DESTAQUES[0],
  )
  const trocar = useCallback((c: string) => {
    document.documentElement.style.setProperty('--accent', c)
    try {
      localStorage.setItem('jv-destaque', c)
    } catch {
      /* modo privado */
    }
    setCor(c)
    window.dispatchEvent(new CustomEvent('jv:destaque', { detail: c }))
  }, [])
  useEffect(() => {
    const on = (e: Event) => setCor((e as CustomEvent<string>).detail)
    window.addEventListener('jv:destaque', on)
    return () => window.removeEventListener('jv:destaque', on)
  }, [])
  return { cor, trocar }
}
