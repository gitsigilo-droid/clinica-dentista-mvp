import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getAgendaDoDentista, atualizarStatus, cancelarAgendamento, lerAgendamentosDoDentista } from '../services/api'
import { useCarregar } from '../hooks'
import { hojeISO, formatarData } from '../utils'
import Loader from '../components/Loader'
import Alerta from '../components/Alerta'
import Botao from '../components/Botao'
import Modal from '../components/Modal'
import Tooltip from '../components/Tooltip'
import EstadoVazio from '../components/EstadoVazio'
import CartaoResumo from '../components/CartaoResumo'
import Icone from '../components/Icone'

const FILTROS = ['Hoje', 'Próximas', 'Concluídas', 'Todas']

export default function Painel() {
  const { usuario } = useAuth()
  const { dados, carregando, erro } = useCarregar(() => getAgendaDoDentista(usuario.dentistaId), [usuario.dentistaId])
  const [lista, setLista] = useState([])
  const [filtro, setFiltro] = useState('Hoje')
  const [alvo, setAlvo] = useState(null)

  useEffect(() => {
    if (dados) setLista(dados)
  }, [dados])

  const hoje = hojeISO()
  const recarregar = () => setLista(lerAgendamentosDoDentista(usuario.dentistaId))

  const resumo = useMemo(
    () => ({
      hoje: lista.filter((a) => a.data === hoje && a.status === 'agendado').length,
      proximas: lista.filter((a) => a.data > hoje && a.status === 'agendado').length,
      concluidas: lista.filter((a) => a.status === 'concluido').length,
    }),
    [lista, hoje]
  )

  const visiveis = useMemo(() => {
    const filtrada = lista.filter((a) => {
      if (filtro === 'Hoje') return a.data === hoje
      if (filtro === 'Próximas') return a.data > hoje && a.status === 'agendado'
      if (filtro === 'Concluídas') return a.status === 'concluido'
      return true
    })
    return filtrada.sort((a, b) => (a.data + a.horario).localeCompare(b.data + b.horario))
  }, [lista, filtro, hoje])

  function concluir(a) {
    atualizarStatus(a.id, 'concluido')
    recarregar()
  }

  function confirmarCancelamento() {
    cancelarAgendamento(alvo.id)
    recarregar()
    setAlvo(null)
  }

  return (
    <div className="container">
      <h1>Painel do dentista</h1>
      <p className="dica">{usuario.nome}</p>

      {carregando && <Loader texto="Carregando agenda..." />}
      {erro && <Alerta tipo="erro" titulo="Erro ao carregar agenda">{erro}</Alerta>}

      {!carregando && !erro && (
        <>
          <div className="resumos">
            <CartaoResumo rotulo="consultas hoje" valor={resumo.hoje} destaque />
            <CartaoResumo rotulo="próximas" valor={resumo.proximas} />
            <CartaoResumo rotulo="concluídas" valor={resumo.concluidas} />
          </div>

          <div className="filtros" role="group" aria-label="Filtrar agenda">
            {FILTROS.map((f) => (
              <button key={f} className={`chip ${f === filtro ? 'chip--ativo' : ''}`} onClick={() => setFiltro(f)}>
                {f}
              </button>
            ))}
          </div>

          {visiveis.length === 0 ? (
            <EstadoVazio titulo="Nenhuma consulta aqui" texto="Troque o filtro para ver outros dias." />
          ) : (
            <ul className="lista">
              {visiveis.map((a) => (
                <li key={a.id} className="lista__item">
                  <div>
                    <strong>{a.horario}</strong> · {a.pacienteNome}
                    <p>{a.servicoNome} · {formatarData(a.data)}</p>
                    <p>
                      <Tooltip texto="Telefone para contato com o paciente">
                        <span className="com-icone"><Icone nome="telefone" tamanho={15} /> {a.telefone}</span>
                      </Tooltip>
                    </p>
                  </div>
                  <div className="lista__acoes">
                    {a.status === 'concluido' ? (
                      <span className="selo selo--ok">Concluída</span>
                    ) : (
                      <>
                        <Botao variante="secundario" onClick={() => concluir(a)}>Concluir</Botao>
                        <Botao variante="perigo" onClick={() => setAlvo(a)}>Cancelar</Botao>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <Modal
        aberto={!!alvo}
        titulo="Cancelar consulta?"
        textoConfirmar="Sim, cancelar"
        aoConfirmar={confirmarCancelamento}
        aoFechar={() => setAlvo(null)}
      >
        {alvo && <p>{alvo.pacienteNome}, {alvo.servicoNome}, {formatarData(alvo.data)} às {alvo.horario}. Essa ação não pode ser desfeita.</p>}
      </Modal>
    </div>
  )
}
