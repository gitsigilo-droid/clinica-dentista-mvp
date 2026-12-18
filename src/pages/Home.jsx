import { Link } from 'react-router-dom'
import Triagem from '../components/Triagem'
import CartaoServico from '../components/CartaoServico'
import Loader from '../components/Loader'
import Alerta from '../components/Alerta'
import Botao from '../components/Botao'
import { getServicos } from '../services/api'
import { useCarregar } from '../hooks'

export default function Home() {
  const { dados, carregando, erro } = useCarregar(getServicos)

  return (
    <>
      <section className="hero">
        <div className="container hero__conteudo">
          <h1>Cuidar do sorriso não precisa ser complicado.</h1>
          <p>Veja os serviços, escolha um horário e agende sua consulta em poucos cliques.</p>
          <Link to="/agendar">
            <Botao>Agendar consulta</Botao>
          </Link>
        </div>
      </section>

      <div className="container">
        <Triagem />

        <section>
          <div className="secao__topo">
            <h2>Serviços em destaque</h2>
            <Link to="/servicos">Ver todos →</Link>
          </div>
          {carregando && <Loader texto="Carregando serviços..." />}
          {erro && <Alerta tipo="erro" titulo="Ops!">{erro}</Alerta>}
          {dados && (
            <div className="grade">
              {dados.slice(0, 3).map((s) => (
                <CartaoServico key={s.id} servico={s} />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
