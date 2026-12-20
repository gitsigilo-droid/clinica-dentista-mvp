import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Botao from '../components/Botao'
import Alerta from '../components/Alerta'
import Loader from '../components/Loader'
import Tooltip from '../components/Tooltip'
import { getServicos, getDentistas, salvarAgendamento, lerAgendamentos } from '../services/api'
import { useCarregar } from '../hooks'
import { useAuth } from '../context/AuthContext'
import { hojeISO } from '../utils'

export default function Agendar() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { usuario } = useAuth()

  const servicos = useCarregar(getServicos)
  const dentistas = useCarregar(getDentistas)

  const [form, setForm] = useState({
    nome: usuario.nome,
    telefone: usuario.telefone ?? '',
    servicoId: params.get('servico') ?? '',
    dentistaId: '',
    data: '',
    horario: '',
  })
  const [erros, setErros] = useState({})
  const [enviando, setEnviando] = useState(false)

  const dentista = dentistas.dados?.find((d) => d.id === Number(form.dentistaId))
  const ocupados = lerAgendamentos()
    .filter((a) => a.status !== 'cancelado' && a.dentistaId === form.dentistaId && a.data === form.data)
    .map((a) => a.horario)

  function mudar(e) {
    const { name, value } = e.target
    // Trocar dentista ou data invalida o horário escolhido antes.
    const limpar = name === 'dentistaId' || name === 'data' ? { horario: '' } : {}
    setForm({ ...form, [name]: value, ...limpar })
    setErros({ ...erros, [name]: undefined })
  }

  function validar() {
    const e = {}
    if (form.nome.trim().length < 3) e.nome = 'Informe seu nome completo.'
    if (form.telefone.replace(/\D/g, '').length < 10) e.telefone = 'Informe um telefone com DDD.'
    if (!form.servicoId) e.servicoId = 'Escolha um serviço.'
    if (!form.dentistaId) e.dentistaId = 'Escolha um dentista.'
    if (!form.data) e.data = 'Escolha uma data.'
    if (!form.horario) e.horario = 'Escolha um horário.'
    return e
  }

  async function enviar(ev) {
    ev.preventDefault()
    const e = validar()
    setErros(e)
    if (Object.keys(e).length) return

    setEnviando(true)
    const servico = servicos.dados.find((s) => s.id === Number(form.servicoId))
    await salvarAgendamento({
      ...form,
      pacienteId: usuario.id,
      pacienteNome: form.nome,
      valor: servico.preco,
      servicoNome: servico.nome,
      dentistaNome: dentista.nome,
    })
    // Redireciona e avisa a próxima página por meio do state da rota.
    navigate('/meus-agendamentos', { state: { sucesso: true, nome: form.nome } })
  }

  if (servicos.carregando || dentistas.carregando) {
    return <div className="container"><Loader texto="Carregando formulário..." /></div>
  }
  if (servicos.erro || dentistas.erro) {
    return (
      <div className="container">
        <Alerta tipo="erro" titulo="Erro ao carregar dados">Tente recarregar a página.</Alerta>
      </div>
    )
  }

  const campo = (nome, rotulo, controle) => (
    <div className={`campo ${erros[nome] ? 'campo--erro' : ''}`}>
      <label htmlFor={nome}>{rotulo}</label>
      {controle}
      {erros[nome] && <small role="alert">{erros[nome]}</small>}
    </div>
  )

  return (
    <div className="container formulario">
      <h1>Agendar consulta</h1>
      <form onSubmit={enviar} noValidate>
        {campo('nome', 'Nome completo',
          <input id="nome" name="nome" value={form.nome} onChange={mudar} autoComplete="name" />)}
        {campo('telefone', 'Telefone (com DDD)',
          <input id="telefone" name="telefone" type="tel" value={form.telefone} onChange={mudar} autoComplete="tel" />)}
        {campo('servicoId', 'Serviço',
          <select id="servicoId" name="servicoId" value={form.servicoId} onChange={mudar}>
            <option value="">Selecione...</option>
            {servicos.dados.map((s) => <option key={s.id} value={s.id}>{s.nome}</option>)}
          </select>)}
        {campo('dentistaId', 'Dentista',
          <select id="dentistaId" name="dentistaId" value={form.dentistaId} onChange={mudar}>
            <option value="">Selecione...</option>
            {dentistas.dados.map((d) => <option key={d.id} value={d.id}>{d.nome} · {d.especialidade}</option>)}
          </select>)}
        {campo('data', 'Data',
          <input id="data" name="data" type="date" min={hojeISO()} value={form.data} onChange={mudar} />)}

        <div className={`campo ${erros.horario ? 'campo--erro' : ''}`}>
          <span className="rotulo">
            Horário{' '}
            <Tooltip texto="Horários riscados já foram reservados para este dentista nesta data.">ⓘ</Tooltip>
          </span>
          {!dentista || !form.data ? (
            <p className="dica">Escolha o dentista e a data para ver os horários.</p>
          ) : (
            <div className="horarios">
              {dentista.horarios.map((h) => {
                const ocupado = ocupados.includes(h)
                return (
                  <button
                    type="button"
                    key={h}
                    disabled={ocupado}
                    className={`chip ${form.horario === h ? 'chip--ativo' : ''} ${ocupado ? 'chip--ocupado' : ''}`}
                    aria-pressed={form.horario === h}
                    onClick={() => mudar({ target: { name: 'horario', value: h } })}
                  >
                    {h}
                  </button>
                )
              })}
            </div>
          )}
          {erros.horario && <small role="alert">{erros.horario}</small>}
        </div>

        <Botao type="submit" carregando={enviando}>Confirmar agendamento</Botao>
      </form>
    </div>
  )
}
