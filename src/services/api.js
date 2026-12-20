import servicos from '../data/servicos.json'
import dentistas from '../data/dentistas.json'
import triagem from '../data/triagem.json'
import usuarios from '../data/usuarios.json'
import semente from '../data/agendamentos.json'
import { hojeISO } from '../utils'
import { gerarHistorico } from './historico'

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

// Serviços ficam no localStorage para a administração poder editar.
// Na primeira visita são copiados de data/servicos.json.
const CHAVE_SERVICOS = 'odontovida:servicos'

function lerServicos() {
  try {
    const bruto = localStorage.getItem(CHAVE_SERVICOS)
    if (bruto !== null) return JSON.parse(bruto)
  } catch {
    return []
  }
  const inicial = servicos.map((s) => ({ ...s, ativo: true }))
  localStorage.setItem(CHAVE_SERVICOS, JSON.stringify(inicial))
  return inicial
}

const gravarServicos = (lista) => localStorage.setItem(CHAVE_SERVICOS, JSON.stringify(lista))
const servicosAtivos = () => lerServicos().filter((s) => s.ativo !== false)

// Pacientes só enxergam serviços ativos.
export const getServicos = (opcoes) => simular(servicosAtivos(), opcoes)
export const getTodosServicos = () => simular(lerServicos(), { atraso: 500 })

export function salvarServico(dados) {
  const lista = lerServicos()
  if (dados.id) {
    gravarServicos(lista.map((s) => (s.id === dados.id ? { ...s, ...dados } : s)))
  } else {
    const id = Math.max(0, ...lista.map((s) => s.id)) + 1
    gravarServicos([...lista, { sintomas: [], ativo: true, ...dados, id }])
  }
}

export const alternarServico = (id) =>
  gravarServicos(lerServicos().map((s) => (s.id === id ? { ...s, ativo: s.ativo === false } : s)))

export const excluirServico = (id) => gravarServicos(lerServicos().filter((s) => s.id !== id))

export const lerTodosServicos = lerServicos
export const getDentistas = (opcoes) => simular(dentistas, { atraso: 400, ...opcoes })
export const getTriagem = () => simular(triagem, { atraso: 200 })

export async function getServicoPorId(id, opcoes) {
  const lista = await simular(servicosAtivos(), opcoes)
  return lista.find((s) => s.id === Number(id)) ?? null
}

// "Banco de dados" dos agendamentos: localStorage, para sobreviver ao recarregar.
// Na primeira visita ele é preenchido com consultas de exemplo (data/agendamentos.json).
const CHAVE = 'odontovida:agendamentos:v2'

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
    valor: servicos.find((s) => s.nome === a.servicoNome)?.preco ?? 0,
  }))
  inicial.push(...gerarHistorico())
  localStorage.setItem(CHAVE, JSON.stringify(inicial))
  return inicial
}

const gravar = (lista) => localStorage.setItem(CHAVE, JSON.stringify(lista))

export const lerAgendamentos = ler
// Consultas canceladas ficam guardadas (para os relatórios), mas somem das listas de uso diário.
const ativos = (lista) => lista.filter((a) => a.status !== 'cancelado')
export const lerAgendamentosDoPaciente = (pacienteId) =>
  ativos(ler()).filter((a) => a.pacienteId === pacienteId)
export const lerAgendamentosDoDentista = (dentistaId) =>
  ativos(ler()).filter((a) => Number(a.dentistaId) === Number(dentistaId))

export const getTodosAgendamentos = () => simular(ler(), { atraso: 700 })

export const getAgendaDoDentista = (dentistaId) =>
  simular(lerAgendamentosDoDentista(dentistaId), { atraso: 600 })

export function salvarAgendamento(dados) {
  const novo = { ...dados, status: 'agendado', id: crypto.randomUUID() }
  gravar([...ler(), novo])
  return simular(novo, { atraso: 900 })
}

export function cancelarAgendamento(id) {
  gravar(ler().map((a) => (a.id === id ? { ...a, status: 'cancelado' } : a)))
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
