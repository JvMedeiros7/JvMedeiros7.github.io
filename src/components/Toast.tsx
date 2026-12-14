import { useEffect, useState } from 'react'

/** Aviso curto no rodapé da tela, disparado por avisar(texto). */
export function Toast() {
  const [msg, setMsg] = useState<{ texto: string; id: number } | null>(null)

  useEffect(() => {
    let t = 0
    const on = (e: Event) => {
      setMsg({ texto: (e as CustomEvent<string>).detail, id: Date.now() })
      window.clearTimeout(t)
      t = window.setTimeout(() => setMsg(null), 2200)
    }
    window.addEventListener('jv:aviso', on)
    return () => {
      window.removeEventListener('jv:aviso', on)
      window.clearTimeout(t)
    }
  }, [])

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center">
      {msg && (
        <span
          key={msg.id}
          className="animate-[sobe_.3s_cubic-bezier(.22,1,.36,1)] rounded-full bg-fg px-4 py-2.5 font-mono text-[13px] text-bg shadow-2xl"
        >
          <span className="text-accent" aria-hidden="true">✓ </span>
          {msg.texto}
        </span>
      )}
    </div>
  )
}
