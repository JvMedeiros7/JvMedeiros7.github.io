import { useCallback, useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const GLIFOS = '{}/<>λ⌘*#=§∆&01[]'

function sortear() {
  return GLIFOS[Math.floor(Math.random() * GLIFOS.length)]
}

/**
 * Hook que embaralha um texto em símbolos e o revela letra a letra.
 * Retorna o texto visível e uma função para disparar a animação.
 */
export function useScramble(texto: string, { duracao = 700 } = {}) {
  const reduz = useReducedMotion()
  const [saida, setSaida] = useState(texto)
  const raf = useRef(0)

  const rodar = useCallback(() => {
    if (reduz) return
    cancelAnimationFrame(raf.current)
    const inicio = performance.now()
    const n = texto.length
    const tick = (agora: number) => {
      const p = Math.min(1, (agora - inicio) / duracao)
      const revelado = Math.floor(p * n)
      let s = ''
      for (let i = 0; i < n; i++) {
        const c = texto[i]
        if (i < revelado || c === ' ' || c === '\n') s += c
        else s += sortear()
      }
      setSaida(s)
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
  }, [texto, duracao, reduz])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  useEffect(() => setSaida(texto), [texto])

  return [saida, rodar] as const
}

type Props = {
  texto: string
  as?: ElementType
  className?: string
  /** dispara ao montar (com atraso opcional) */
  aoMontar?: boolean
  atraso?: number
  /** dispara ao passar o mouse ou focar */
  aoPassar?: boolean
  duracao?: number
  children?: ReactNode
}

/** Texto que se decodifica a partir de símbolos. O leitor de tela recebe o texto real. */
export function Scramble({ texto, as: Tag = 'span', className, aoMontar, atraso = 0, aoPassar, duracao }: Props) {
  const [saida, rodar] = useScramble(texto, { duracao })

  useEffect(() => {
    if (!aoMontar) return
    const id = window.setTimeout(rodar, atraso)
    return () => window.clearTimeout(id)
  }, [aoMontar, atraso, rodar])

  return (
    <Tag
      className={className}
      onMouseEnter={aoPassar ? rodar : undefined}
      onFocus={aoPassar ? rodar : undefined}
    >
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">{saida}</span>
    </Tag>
  )
}
