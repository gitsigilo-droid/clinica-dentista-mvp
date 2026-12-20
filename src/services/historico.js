import servicos from '../data/servicos.json'
import dentistas from '../data/dentistas.json'

// Gerador pseudoaleatório com semente fixa: o histórico fictício é sempre o mesmo.
function aleatorio(semente) {
  return () => {
    semente = (semente + 0x6d2b79f5) | 0
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const NOMES = ['Carla Mendes', 'João Pedro', 'Marina Alves', 'Lucas Ferreira', 'Patrícia Gomes', 'Rodrigo Santos', 'Fernanda Lopes', 'Thiago Rocha', 'Juliana Prado', 'Eduardo Nunes', 'Beatriz Carvalho', 'Gustavo Pires']

const dataLocal = (d) => d.toLocaleDateString('sv-SE')

// Serviços baratos são mais frequentes; implante é raro.
function sortearServico(rnd) {
  const pesos = servicos.map((s) => 1000 / s.preco)
  let r = rnd() * pesos.reduce((a, b) => a + b, 0)
  return servicos[pesos.findIndex((p) => (r -= p) < 0)]
}

// Cria consultas dos últimos meses (a clínica vem crescendo mês a mês).
export function gerarHistorico(meses = 6) {
  const rnd = aleatorio(123)
  const hoje = new Date()
  const lista = []

  for (let m = meses - 1; m >= 0; m--) {
    const base = new Date(hoje.getFullYear(), hoje.getMonth() - m, 1)
    const ultimoDia = m === 0 ? hoje.getDate() - 1 : new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate()
    const diasUteis = []
    for (let d = 1; d <= ultimoDia; d++) {
      const dia = new Date(base.getFullYear(), base.getMonth(), d)
      if (dia.getDay() !== 0 && dia.getDay() !== 6) diasUteis.push(dia)
    }
    if (diasUteis.length === 0) continue

    const total = Math.round((20 + (meses - 1 - m) * 3 + rnd() * 8) * (m === 0 ? Math.min(1, diasUteis.length / 15) : 1))
    for (let i = 0; i < total; i++) {
      const servico = sortearServico(rnd)
      const dentista = dentistas[Math.floor(rnd() * dentistas.length)]
      lista.push({
        id: `hist-${m}-${i}`,
        pacienteId: 0,
        pacienteNome: NOMES[Math.floor(rnd() * NOMES.length)],
        telefone: `(86) 9${Math.floor(1000 + rnd() * 8999)}-${Math.floor(1000 + rnd() * 8999)}`,
        servicoNome: servico.nome,
        dentistaId: String(dentista.id),
        dentistaNome: dentista.nome,
        data: dataLocal(diasUteis[Math.floor(rnd() * diasUteis.length)]),
        horario: dentista.horarios[Math.floor(rnd() * dentista.horarios.length)],
        status: rnd() < 0.1 ? 'cancelado' : 'concluido',
        valor: servico.preco,
      })
    }
  }
  return lista
}
