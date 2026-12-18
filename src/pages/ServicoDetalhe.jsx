import { useParams, useNavigate, Link } from 'react-router-dom'
import Botao from '../components/Botao'
import Loader from '../components/Loader'
import Alerta from '../components/Alerta'
import { formatarPreco } from '../components/CartaoServico'
import { getServicoPorId } from '../services/api'
import { useCarregar } from '../hooks'

export default function ServicoDetalhe() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { dados: servico, carregando, erro } = useCarregar(() => getServicoPorId(id), [id])

  if (carregando) return <div className="container"><Loader texto="Carregando serviço..." /></div>
  if (erro) return <div className="container"><Alerta tipo="erro">{erro}</Alerta></div>

  if (!servico) {
    return (
      <div className="container">
        <Alerta tipo="aviso" titulo="Serviço não encontrado">
          O serviço #{id} não existe. <Link to="/servicos">Voltar para a lista</Link>
        </Alerta>
      </div>
    )
  }

  return (
    <div className="container detalhe">
      <Link to="/servicos" className="voltar">← Voltar aos serviços</Link>
      <div className="detalhe__icone" aria-hidden="true">{servico.icone}</div>
      <span className="selo">{servico.categoria}</span>
      <h1>{servico.nome}</h1>
      <p className="detalhe__lead">{servico.descricao}</p>
      <p>{servico.detalhes}</p>
      <ul className="detalhe__dados">
        <li><strong>Valor de referência:</strong> {formatarPreco(servico.preco)}</li>
        <li><strong>Duração média:</strong> {servico.duracao} minutos</li>
      </ul>
      <Botao onClick={() => navigate(`/agendar?servico=${servico.id}`)}>
        Agendar este serviço
      </Botao>
    </div>
  )
}
