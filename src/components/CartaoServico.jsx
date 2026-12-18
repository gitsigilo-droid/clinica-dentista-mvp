import { useNavigate } from 'react-router-dom'
import Botao from './Botao'
import Tooltip from './Tooltip'

export const formatarPreco = (v) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function CartaoServico({ servico }) {
  const navigate = useNavigate()

  return (
    <article className="cartao">
      <div className="cartao__icone" aria-hidden="true">{servico.icone}</div>
      <span className="selo">{servico.categoria}</span>
      <h3>{servico.nome}</h3>
      <p>{servico.descricao}</p>
      <p className="cartao__meta">
        <Tooltip texto="Valor de referência. O preço final é confirmado na avaliação.">
          <span>A partir de {formatarPreco(servico.preco)} ⓘ</span>
        </Tooltip>
        <span>{servico.duracao} min</span>
      </p>
      <div className="cartao__acoes">
        <Botao variante="secundario" onClick={() => navigate(`/servicos/${servico.id}`)}>
          Ver detalhes
        </Botao>
        <Botao onClick={() => navigate(`/agendar?servico=${servico.id}`)}>Agendar</Botao>
      </div>
    </article>
  )
}
