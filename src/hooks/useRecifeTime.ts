import { useEffect, useState } from 'react'

const fmt = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Recife',
  hour: '2-digit',
  minute: '2-digit',
})

/** Hora local de Recife, atualizada a cada 10 s. */
export function useRecifeTime() {
  const [hora, setHora] = useState(() => fmt.format(new Date()))
  useEffect(() => {
    const id = window.setInterval(() => setHora(fmt.format(new Date())), 10_000)
    return () => window.clearInterval(id)
  }, [])
  return hora
}
