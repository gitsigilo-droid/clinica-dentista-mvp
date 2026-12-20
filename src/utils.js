export function hojeISO(deslocamentoDias = 0) {
  const d = new Date()
  d.setDate(d.getDate() + deslocamentoDias)
  return d.toLocaleDateString('sv-SE')
}

export const formatarData = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR')

export const formatarMoeda = (v) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

export const paginaInicial = (perfil) =>
  ({ dentista: '/painel', admin: '/admin' })[perfil] ?? '/'

export function nomeDoMes(mes) {
  const [a, m] = mes.split('-')
  return new Date(Number(a), Number(m) - 1, 1)
    .toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })
    .replace('. de ', '/')
    .replace(' de ', '/')
}
