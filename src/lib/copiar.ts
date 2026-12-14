export async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = texto
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

/** Avisos curtos (toast) disparados de qualquer lugar. */
export function avisar(texto: string) {
  window.dispatchEvent(new CustomEvent('jv:aviso', { detail: texto }))
}
