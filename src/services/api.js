import servicos from '../data/servicos.json'
import dentistas from '../data/dentistas.json'
import triagem from '../data/triagem.json'
import usuarios from '../data/usuarios.json'
import semente from '../data/agendamentos.json'
import { hojeISO } from '../utils'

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
// Na primeira visita ele é preenchido com consultas de exemplo (data/agendamentos.json).
const CHAVE = 'odontovida:agendamentos'

function ler() {
  try {
    const bruto = localStorage.getItem(CHAVE)
    if (bruto !== null) return JSON.parse(bruto)
  } catch {
    return []
  }
  const inicial = semente.map(({ dias, ...a }, i) => ({
    ...a,
    id: `exemplo-${i}`,
    data: hojeISO(dias),
  }))
  localStorage.setItem(CHAVE, JSON.stringify(inicial))
  return inicial
}

const gravar = (lista) => localStorage.setItem(CHAVE, JSON.stringify(lista))

export const lerAgendamentos = ler
export const lerAgendamentosDoPaciente = (pacienteId) =>
  ler().filter((a) => a.pacienteId === pacienteId)
export const lerAgendamentosDoDentista = (dentistaId) =>
  ler().filter((a) => Number(a.dentistaId) === Number(dentistaId))

export const getAgendaDoDentista = (dentistaId) =>
  simular(lerAgendamentosDoDentista(dentistaId), { atraso: 600 })

export function salvarAgendamento(dados) {
  const novo = { ...dados, status: 'agendado', id: crypto.randomUUID() }
  gravar([...ler(), novo])
  return simular(novo, { atraso: 900 })
}

export function cancelarAgendamento(id) {
  gravar(ler().filter((a) => a.id !== id))
}

export function atualizarStatus(id, status) {
  gravar(ler().map((a) => (a.id === id ? { ...a, status } : a)))
}

// Login simulado: confere e-mail e senha no JSON. Não é seguro de verdade,
// serve só para demonstrar o fluxo de autenticação no front-end.
export async function autenticar(email, senha) {
  const lista = await simular(usuarios, { atraso: 800 })
  const achado = lista.find((u) => u.email === email.trim().toLowerCase() && u.senha === senha)
  if (!achado) throw new Error('E-mail ou senha incorretos.')
  const { senha: _senha, ...publico } = achado
  return publico
}
