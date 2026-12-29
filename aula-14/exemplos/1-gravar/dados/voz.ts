// 67 segundos viram 1:07.
export function relogio(segundos: number) {
  const s = Math.floor(segundos)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
