import servicos from '../data/servicos.json'
import dentistas from '../data/dentistas.json'
import triagem from '../data/triagem.json'

// Simula uma requisição de rede: lê o JSON local depois de um pequeno atraso.
// Se "falhar" for true, rejeita a promessa para exercitar a tela de erro.
function simular(dado, { falhar = false, atraso = 700 } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (falhar) reject(new Error('Não foi possível carregar os dados.'))
      else resolve(structuredClone(dado))
    }, atraso)
  })
}

export const getServicos = (opcoes) => simular(servicos, opcoes)
export const getDentistas = (opcoes) => simular(dentistas, { atraso: 400, ...opcoes })
export const getTriagem = () => simular(triagem, { atraso: 200 })

export async function getServicoPorId(id, opcoes) {
  const lista = await simular(servicos, opcoes)
  return lista.find((s) => s.id === Number(id)) ?? null
}

// "Banco de dados" dos agendamentos: localStorage, para sobreviver ao recarregar.
const CHAVE = 'sorriso-claro:agendamentos'

export function lerAgendamentos() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) ?? []
  } catch {
    return []
  }
}

export function salvarAgendamento(dados) {
  const novo = { ...dados, id: crypto.randomUUID() }
  localStorage.setItem(CHAVE, JSON.stringify([...lerAgendamentos(), novo]))
  return simular(novo, { atraso: 900 })
}

export function cancelarAgendamento(id) {
  const restantes = lerAgendamentos().filter((a) => a.id !== id)
  localStorage.setItem(CHAVE, JSON.stringify(restantes))
}
