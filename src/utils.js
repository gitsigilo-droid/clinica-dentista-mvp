// Data local (não UTC) no formato AAAA-MM-DD.
export function hojeISO(deslocamentoDias = 0) {
  const d = new Date()
  d.setDate(d.getDate() + deslocamentoDias)
  return d.toLocaleDateString('sv-SE')
}

export const formatarData = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR')
