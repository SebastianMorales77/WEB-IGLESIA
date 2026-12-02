// Fechas en formato 'AAAA-MM-DD' (ej. '2026-12-24')
const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

export const hoyISO = () => {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export const partes = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return { dia: String(d).padStart(2, '0'), mes: MESES[m - 1], anio: y }
}

export const esFutura = (iso) => iso >= hoyISO()
export const ordenar = (a, b) => (a.fecha > b.fecha ? 1 : -1)
