import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import Alerta from '../components/Alerta'
import Botao from '../components/Botao'
import Modal from '../components/Modal'
import EstadoVazio from '../components/EstadoVazio'
import { lerAgendamentos, cancelarAgendamento } from '../services/api'

const formatarData = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR')

export default function MeusAgendamentos() {
  const location = useLocation()
  const navigate = useNavigate()
  const [lista, setLista] = useState(lerAgendamentos)
  const [alvo, setAlvo] = useState(null)
  const [aviso, setAviso] = useState(location.state?.sucesso ? location.state.nome : null)
  const [cancelado, setCancelado] = useState(false)

  function confirmarCancelamento() {
    cancelarAgendamento(alvo.id)
    setLista(lerAgendamentos())
    setAlvo(null)
    setAviso(null)
    setCancelado(true)
  }

  function fecharAviso() {
    setAviso(null)
    // Limpa o state da rota para o aviso não voltar ao recarregar.
    navigate(location.pathname, { replace: true, state: null })
  }

  return (
    <div className="container">
      <h1>Meus agendamentos</h1>

      {aviso && (
        <Alerta tipo="sucesso" titulo="Consulta agendada!" aoFechar={fecharAviso}>
          Tudo certo, {aviso.split(' ')[0]}. Enviaremos um lembrete antes do horário.
        </Alerta>
      )}
      {cancelado && (
        <Alerta tipo="info" aoFechar={() => setCancelado(false)}>Agendamento cancelado.</Alerta>
      )}

      {lista.length === 0 ? (
        <EstadoVazio
          titulo="Você ainda não tem consultas"
          texto="Que tal marcar a primeira?"
          rotuloAcao="Agendar agora"
          aoClicar={() => navigate('/agendar')}
        />
      ) : (
        <ul className="lista">
          {lista.map((a) => (
            <li key={a.id} className="lista__item">
              <div>
                <strong>{a.servicoNome}</strong>
                <p>{a.dentistaNome}</p>
                <p>{formatarData(a.data)} às {a.horario}</p>
              </div>
              <Botao variante="perigo" onClick={() => setAlvo(a)}>Cancelar</Botao>
            </li>
          ))}
        </ul>
      )}

      <p><Link to="/agendar">+ Nova consulta</Link></p>

      <Modal
        aberto={!!alvo}
        titulo="Cancelar consulta?"
        textoConfirmar="Sim, cancelar"
        aoConfirmar={confirmarCancelamento}
        aoFechar={() => setAlvo(null)}
      >
        {alvo && <p>{alvo.servicoNome} com {alvo.dentistaNome}, em {formatarData(alvo.data)} às {alvo.horario}. Essa ação não pode ser desfeita.</p>}
      </Modal>
    </div>
  )
}
