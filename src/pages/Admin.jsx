import { useMemo, useState } from 'react'
import { getTodosAgendamentos } from '../services/api'
import { useCarregar } from '../hooks'
import { formatarData, formatarMoeda, nomeDoMes } from '../utils'
import {
  ultimosMeses, doMes, resumoDoMes, faturamentoPorMes, porDentista, topServicos, variacao, valorDe, gerarCSV,
} from '../relatorios'
import Loader from '../components/Loader'
import Alerta from '../components/Alerta'
import Botao from '../components/Botao'
import Tooltip from '../components/Tooltip'
import EstadoVazio from '../components/EstadoVazio'
import CartaoResumo from '../components/CartaoResumo'
import GraficoBarras from '../components/GraficoBarras'

const MESES = ultimosMeses(6)
const POR_PAGINA = 10
const ROTULO_STATUS = { agendado: 'Agendada', concluido: 'Concluída', cancelado: 'Cancelada' }

const pct = (v) => `${v >= 0 ? '+' : ''}${(v * 100).toFixed(0)}%`

export default function Admin() {
  const { dados, carregando, erro } = useCarregar(getTodosAgendamentos)
  const [mes, setMes] = useState(MESES[MESES.length - 1])
  const [dentista, setDentista] = useState('Todos')
  const [status, setStatus] = useState('Todos')
  const [limite, setLimite] = useState(POR_PAGINA)

  const lista = dados ?? []
  const doPeriodo = useMemo(() => doMes(lista, mes), [lista, mes])
  const resumo = useMemo(() => resumoDoMes(lista, mes), [lista, mes])
  const anterior = useMemo(() => {
    const i = MESES.indexOf(mes)
    return i > 0 ? resumoDoMes(lista, MESES[i - 1]) : null
  }, [lista, mes])
  const grafico = useMemo(() => faturamentoPorMes(lista, MESES), [lista])
  const dentistas = useMemo(() => porDentista(doPeriodo), [doPeriodo])
  const servicos = useMemo(() => topServicos(doPeriodo), [doPeriodo])

  const agenda = useMemo(
    () =>
      doPeriodo
        .filter((a) => (dentista === 'Todos' || a.dentistaNome === dentista) && (status === 'Todos' || a.status === status))
        .sort((a, b) => (b.data + b.horario).localeCompare(a.data + a.horario)),
    [doPeriodo, dentista, status]
  )

  const emAndamento = mes === MESES[MESES.length - 1]
  // Mês pela metade não pode ser comparado com um mês fechado.
  const varReceita = anterior && !emAndamento ? variacao(resumo.receita, anterior.receita) : null

  function exportar() {
    const blob = new Blob([gerarCSV(doPeriodo)], { type: 'text/csv;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `relatorio-${mes}.csv`
    link.click()
    URL.revokeObjectURL(link.href)
  }

  function escolherMes(m) {
    setMes(m)
    setDentista('Todos')
    setStatus('Todos')
    setLimite(POR_PAGINA)
  }

  return (
    <div className="container">
      <div className="secao__topo">
        <h1>Administração</h1>
        <Botao variante="secundario" onClick={exportar} disabled={!dados}>Exportar CSV do mês</Botao>
      </div>

      {carregando && <Loader texto="Gerando relatórios..." />}
      {erro && <Alerta tipo="erro" titulo="Erro ao carregar relatórios">{erro}</Alerta>}

      {dados && (
        <>
          <div className="campo campo--mes">
            <label htmlFor="mes">Mês do relatório</label>
            <select id="mes" value={mes} onChange={(e) => escolherMes(e.target.value)}>
              {[...MESES].reverse().map((m) => <option key={m} value={m}>{nomeDoMes(m)}</option>)}
            </select>
          </div>
          {emAndamento && <Alerta tipo="aviso">Mês em andamento: o faturamento conta só as consultas já concluídas.</Alerta>}

          <div className="resumos resumos--5">
            <CartaoResumo
              destaque
              rotulo="faturamento"
              valor={formatarMoeda(resumo.receita)}
              nota={varReceita !== null ? `${pct(varReceita)} vs. mês anterior` : undefined}
            />
            <CartaoResumo rotulo="consultas realizadas" valor={resumo.realizadas} />
            <CartaoResumo rotulo="ticket médio" valor={formatarMoeda(resumo.ticketMedio)} />
            <CartaoResumo rotulo="canceladas" valor={resumo.canceladas} nota={`${(resumo.taxaCancelamento * 100).toFixed(0)}% do total`} />
            <CartaoResumo rotulo="previsto (agendadas)" valor={formatarMoeda(resumo.previsto)} />
          </div>

          <section className="painel-bloco">
            <h2>Faturamento por mês</h2>
            <p className="dica">Clique em uma barra para ver o relatório daquele mês.</p>
            <GraficoBarras dados={grafico} selecionado={mes} aoSelecionar={escolherMes} formatar={formatarMoeda} rotuloDe={(m) => nomeDoMes(m).split('/')[0]} />
          </section>

          <div className="duas-colunas">
            <section className="painel-bloco">
              <h2>Por dentista</h2>
              {dentistas.length === 0 ? (
                <p className="dica">Sem consultas neste mês.</p>
              ) : (
                <table className="tabela">
                  <thead>
                    <tr><th>Dentista</th><th>Consultas</th><th>Cancel.</th><th>Receita</th></tr>
                  </thead>
                  <tbody>
                    {dentistas.map((d) => (
                      <tr key={d.nome}>
                        <td>{d.nome}</td>
                        <td>{d.realizadas}</td>
                        <td>{d.canceladas}</td>
                        <td>{formatarMoeda(d.receita)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>

            <section className="painel-bloco">
              <h2>
                Serviços mais procurados{' '}
                <Tooltip texto="Ranking por número de consultas concluídas no mês.">ⓘ</Tooltip>
              </h2>
              {servicos.length === 0 ? (
                <p className="dica">Sem consultas concluídas neste mês.</p>
              ) : (
                <ol className="ranking">
                  {servicos.map((s) => (
                    <li key={s.nome}>
                      <span>{s.nome}</span>
                      <span>{s.realizadas}× · {formatarMoeda(s.receita)}</span>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </div>

          <section className="painel-bloco">
            <h2>Agenda geral</h2>
            <div className="filtros-linha">
              <div className="campo">
                <label htmlFor="f-dentista">Dentista</label>
                <select id="f-dentista" value={dentista} onChange={(e) => { setDentista(e.target.value); setLimite(POR_PAGINA) }}>
                  <option>Todos</option>
                  {[...new Set(doPeriodo.map((a) => a.dentistaNome))].map((n) => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div className="campo">
                <label htmlFor="f-status">Situação</label>
                <select id="f-status" value={status} onChange={(e) => { setStatus(e.target.value); setLimite(POR_PAGINA) }}>
                  <option value="Todos">Todas</option>
                  <option value="agendado">Agendadas</option>
                  <option value="concluido">Concluídas</option>
                  <option value="cancelado">Canceladas</option>
                </select>
              </div>
            </div>

            {agenda.length === 0 ? (
              <EstadoVazio titulo="Nenhuma consulta encontrada" texto="Troque os filtros ou o mês." />
            ) : (
              <>
                <ul className="lista">
                  {agenda.slice(0, limite).map((a) => (
                    <li key={a.id} className="lista__item">
                      <div>
                        <strong>{formatarData(a.data)} · {a.horario}</strong> · {a.pacienteNome}
                        <p>{a.servicoNome} com {a.dentistaNome}</p>
                      </div>
                      <div className="lista__acoes">
                        <span>{formatarMoeda(valorDe(a))}</span>
                        <span className={`selo selo--${a.status}`}>{ROTULO_STATUS[a.status]}</span>
                      </div>
                    </li>
                  ))}
                </ul>
                {limite < agenda.length && (
                  <Botao variante="secundario" onClick={() => setLimite(limite + POR_PAGINA)}>
                    Mostrar mais ({agenda.length - limite})
                  </Botao>
                )}
              </>
            )}
          </section>
        </>
      )}
    </div>
  )
}
