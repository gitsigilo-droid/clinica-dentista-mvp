import { Link } from 'react-router-dom'
import Triagem from '../components/Triagem'
import Carrossel from '../components/Carrossel'
import CartaoServico from '../components/CartaoServico'
import Revelar from '../components/Revelar'
import Loader from '../components/Loader'
import Alerta from '../components/Alerta'
import Botao from '../components/Botao'
import Icone from '../components/Icone'
import fotos from '../data/fotos.json'
import { getServicos, getDentistas } from '../services/api'
import { useCarregar } from '../hooks'

const PASSOS = [
  { titulo: 'Escolha o serviço', texto: 'Veja o que a clínica oferece, com valores de referência e duração.' },
  { titulo: 'Marque dentista e horário', texto: 'Os horários livres aparecem na hora. Os já reservados ficam riscados.' },
  { titulo: 'Acompanhe sua consulta', texto: 'Veja, e cancele se precisar, em Meus agendamentos.' },
]

const iniciais = (nome) => nome.replace(/^Dra?\.\s*/, '').split(' ').map((p) => p[0]).slice(0, 2).join('')

export default function Home() {
  const servicos = useCarregar(getServicos)
  const equipe = useCarregar(getDentistas)

  return (
    <>
      <section className="topo">
        <div className="container topo__grade">
          <div className="topo__texto">
            <span className="topo__selo">Agendamento online</span>
            <h1>
              Um sorriso saudável começa <em>com uma boa conversa.</em>
            </h1>
            <p>
              Escolha o serviço, o dentista e o horário que cabem na sua rotina. Sem ligação, sem espera.
            </p>
            <div className="topo__acoes">
              <Link to="/agendar"><Botao>Agendar consulta</Botao></Link>
              <Link to="/servicos"><Botao variante="secundario">Ver serviços</Botao></Link>
            </div>
            <ul className="topo__numeros">
              <li><strong>{servicos.dados?.length ?? '–'}</strong><span>serviços</span></li>
              <li><strong>{equipe.dados?.length ?? '–'}</strong><span>dentistas</span></li>
              <li><strong>Raio-X</strong><span>na própria clínica</span></li>
            </ul>
          </div>
          <div className="topo__foto">
            <img src="/img/sala.jpg" alt="Sala de atendimento da clínica" />
            <div className="topo__cartao">
              <Icone nome="agenda" tamanho={20} />
              <span>Agende em poucos cliques</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <Revelar>
          <section className="faixa-passos" aria-labelledby="titulo-passos">
            <h2 id="titulo-passos">Como funciona</h2>
            <ol className="passos">
              {PASSOS.map((p, i) => (
                <li key={p.titulo}>
                  <span className="passos__numero">{i + 1}</span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
          </section>
        </Revelar>

        <Revelar>
          <section className="bloco-carrossel" aria-labelledby="titulo-clinica">
            <div className="secao__topo">
              <h2 id="titulo-clinica">Conheça a clínica</h2>
              <Link to="/clinica">Ver mais fotos</Link>
            </div>
            <Carrossel itens={fotos} />
          </section>
        </Revelar>

        <Revelar><Triagem /></Revelar>

        <Revelar>
          <section className="bloco-servicos">
            <div className="secao__topo">
              <h2>Serviços em destaque</h2>
              <Link to="/servicos">Ver todos</Link>
            </div>
            {servicos.carregando && <Loader texto="Carregando serviços..." />}
            {servicos.erro && <Alerta tipo="erro" titulo="Ops!">{servicos.erro}</Alerta>}
            {servicos.dados && (
              <div className="grade">
                {servicos.dados.slice(0, 3).map((s) => (
                  <CartaoServico key={s.id} servico={s} />
                ))}
              </div>
            )}
          </section>
        </Revelar>

        <Revelar>
          <section className="bloco-equipe" aria-labelledby="titulo-equipe">
            <h2 id="titulo-equipe">Nossa equipe</h2>
            {equipe.carregando && <Loader texto="Carregando equipe..." />}
            {equipe.dados && (
              <div className="equipe">
                {equipe.dados.map((d, i) => (
                  <article key={d.id} className="equipe__membro">
                    <div className={`equipe__avatar equipe__avatar--${i % 3}`} aria-hidden="true">{iniciais(d.nome)}</div>
                    <h3>{d.nome}</h3>
                    <p>{d.especialidade}</p>
                    <Link to={`/agendar?dentista=${d.id}`}>Agendar com {d.nome.split(' ')[0]} {d.nome.split(' ')[1]}</Link>
                  </article>
                ))}
              </div>
            )}
          </section>
        </Revelar>

        <Revelar>
          <section className="chamada">
            <h2>Pronto para cuidar do seu sorriso?</h2>
            <p>Leva menos de um minuto para marcar.</p>
            <Link to="/agendar"><Botao>Agendar consulta</Botao></Link>
          </section>
        </Revelar>
      </div>
    </>
  )
}
