import { useEffect, useMemo, useState } from 'react'
import { getTodosAgendamentos, lerAgendamentos, atualizarStatus, cancelarAgendamento } from '../../services/api'
import { useCarregar } from '../../hooks'
import { formatarData, formatarMoeda, nomeDoMes } from '../../utils'
import { ultimosMeses, valorDe } from '../../relatorios'
import Loader from '../../components/Loader'
import Alerta from '../../components/Alerta'
import Botao from '../../components/Botao'
import Modal from '../../components/Modal'
import CampoBusca from '../../components/CampoBusca'
import EstadoVazio from '../../components/EstadoVazio'

const MESES = ultimosMeses(6)
const POR_PAGINA = 10
const ROTULO_STATUS = { agendado: 'Agendada', concluido: 'Concluída', cancelado: 'Cancelada' }

export default function AdminAgendamentos() {
  const { dados, carregando, erro } = useCarregar(getTodosAgendamentos)
  const [lista, setLista] = useState([])
  const [mes, setMes] = useState(MESES[MESES.length - 1])
  const [dentista, setDentista] = useState('Todos')
  const [status, setStatus] = useState('Todos')
  const [busca, setBusca] = useState('')
  const [limite, setLimite] = useState(POR_PAGINA)
  const [alvo, setAlvo] = useState(null)

  useEffect(() => {
    if (dados) setLista(dados)
  }, [dados])

  const nomesDentistas = useMemo(() => [...new Set(lista.map((a) => a.dentistaNome))], [lista])

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return lista
      .filter(
        (a) =>
          (mes === 'Todos' || a.data.startsWith(mes)) &&
          (dentista === 'Todos' || a.dentistaNome === dentista) &&
          (status === 'Todos' || a.status === status) &&
          a.pacienteNome.toLowerCase().includes(termo)
      )
      .sort((a, b) => (b.data + b.horario).localeCompare(a.data + a.horario))
  }, [lista, mes, dentista, status, busca])

  const mudarFiltro = (setter) => (e) => {
    setter(e.target.value)
    setLimite(POR_PAGINA)
  }

  function concluir(a) {
    atualizarStatus(a.id, 'concluido')
    setLista(lerAgendamentos())
  }

  function confirmarCancelamento() {
    cancelarAgendamento(alvo.id)
    setLista(lerAgendamentos())
    setAlvo(null)
  }

  return (
    <>
      <h1>Agendamentos</h1>

      {carregando && <Loader texto="Carregando agendamentos..." />}
      {erro && <Alerta tipo="erro" titulo="Erro ao carregar agendamentos">{erro}</Alerta>}

      {dados && (
        <>
          <div className="filtros-linha">
            <div className="campo">
              <label htmlFor="f-mes">Mês</label>
              <select id="f-mes" value={mes} onChange={mudarFiltro(setMes)}>
                <option value="Todos">Todos</option>
                {[...MESES].reverse().map((m) => <option key={m} value={m}>{nomeDoMes(m)}</option>)}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="f-dentista">Dentista</label>
              <select id="f-dentista" value={dentista} onChange={mudarFiltro(setDentista)}>
                <option>Todos</option>
                {nomesDentistas.map((n) => <option key={n}>{n}</option>)}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="f-status">Situação</label>
              <select id="f-status" value={status} onChange={mudarFiltro(setStatus)}>
                <option value="Todos">Todas</option>
                <option value="agendado">Agendadas</option>
                <option value="concluido">Concluídas</option>
                <option value="cancelado">Canceladas</option>
              </select>
            </div>
          </div>
          <CampoBusca valor={busca} aoMudar={(v) => { setBusca(v); setLimite(POR_PAGINA) }} placeholder="Buscar paciente" />

          <p className="dica">{filtrados.length} consulta(s) encontrada(s)</p>

          {filtrados.length === 0 ? (
            <EstadoVazio titulo="Nenhuma consulta encontrada" texto="Troque os filtros ou o mês." />
          ) : (
            <>
              <ul className="lista">
                {filtrados.slice(0, limite).map((a) => (
                  <li key={a.id} className="lista__item">
                    <div>
                      <strong>{formatarData(a.data)} · {a.horario}</strong> · {a.pacienteNome}
                      <p>{a.servicoNome} com {a.dentistaNome}</p>
                    </div>
                    <div className="lista__acoes">
                      <span>{formatarMoeda(valorDe(a))}</span>
                      <span className={`selo selo--${a.status}`}>{ROTULO_STATUS[a.status]}</span>
                      {a.status === 'agendado' && (
                        <>
                          <Botao variante="secundario" onClick={() => concluir(a)}>Concluir</Botao>
                          <Botao variante="perigo" onClick={() => setAlvo(a)}>Cancelar</Botao>
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              {limite < filtrados.length && (
                <Botao variante="secundario" onClick={() => setLimite(limite + POR_PAGINA)}>
                  Mostrar mais ({filtrados.length - limite})
                </Botao>
              )}
            </>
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
    </>
  )
}
