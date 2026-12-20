import servicos from './data/servicos.json'

// Funções puras de relatório: recebem a lista de agendamentos e devolvem números.
export const valorDe = (a) => a.valor ?? servicos.find((s) => s.nome === a.servicoNome)?.preco ?? 0
const soma = (lista) => lista.reduce((t, a) => t + valorDe(a), 0)

export function ultimosMeses(n = 6) {
  const h = new Date()
  return Array.from({ length: n }, (_, i) =>
    new Date(h.getFullYear(), h.getMonth() - (n - 1 - i), 1).toLocaleDateString('sv-SE').slice(0, 7)
  )
}

export const doMes = (lista, mes) => lista.filter((a) => a.data.startsWith(mes))

export function resumoDoMes(lista, mes) {
  const doPeriodo = doMes(lista, mes)
  const realizadas = doPeriodo.filter((a) => a.status === 'concluido')
  const canceladas = doPeriodo.filter((a) => a.status === 'cancelado')
  const agendadas = doPeriodo.filter((a) => a.status === 'agendado')
  const receita = soma(realizadas)
  return {
    receita,
    previsto: soma(agendadas),
    realizadas: realizadas.length,
    canceladas: canceladas.length,
    taxaCancelamento: doPeriodo.length ? canceladas.length / doPeriodo.length : 0,
    ticketMedio: realizadas.length ? receita / realizadas.length : 0,
  }
}

export function faturamentoPorMes(lista, meses) {
  return meses.map((mes) => ({ mes, valor: resumoDoMes(lista, mes).receita }))
}

function agrupar(lista, chave) {
  const mapa = new Map()
  lista.forEach((a) => {
    const item = mapa.get(a[chave]) ?? { nome: a[chave], realizadas: 0, canceladas: 0, receita: 0 }
    if (a.status === 'concluido') {
      item.realizadas += 1
      item.receita += valorDe(a)
    }
    if (a.status === 'cancelado') item.canceladas += 1
    mapa.set(a[chave], item)
  })
  return [...mapa.values()]
}

export const porDentista = (listaDoMes) =>
  agrupar(listaDoMes, 'dentistaNome').sort((a, b) => b.receita - a.receita)

export const topServicos = (listaDoMes, limite = 5) =>
  agrupar(listaDoMes, 'servicoNome')
    .filter((s) => s.realizadas > 0)
    .sort((a, b) => b.realizadas - a.realizadas)
    .slice(0, limite)

export function variacao(atual, anterior) {
  if (!anterior) return null
  return (atual - anterior) / anterior
}

// CSV com ; e BOM, para abrir direto no Excel em português.
export function gerarCSV(lista) {
  const campo = (v) => `"${String(v).replace(/"/g, '""')}"`
  const linhas = [['Data', 'Horário', 'Paciente', 'Dentista', 'Serviço', 'Status', 'Valor']]
  lista.forEach((a) =>
    linhas.push([a.data, a.horario, a.pacienteNome, a.dentistaNome, a.servicoNome, a.status, valorDe(a)])
  )
  return '\ufeff' + linhas.map((l) => l.map(campo).join(';')).join('\n')
}
