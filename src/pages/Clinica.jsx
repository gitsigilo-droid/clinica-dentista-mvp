import { Link } from 'react-router-dom'
import fotos from '../data/fotos.json'
import Botao from '../components/Botao'

export default function Clinica() {
  return (
    <div className="container">
      <h1>A clínica</h1>
      <p className="detalhe__lead">
        Um espaço pensado para você chegar tranquilo e sair sorrindo. Conheça os ambientes onde a equipe atende.
      </p>

      <div className="galeria">
        {fotos.map((f) => (
          <figure key={f.id} className="galeria__item">
            <img src={f.arquivo} alt={f.titulo} loading="lazy" />
            <figcaption>
              <strong>{f.titulo}</strong>
              <span>{f.descricao}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <p>
        <Link to="/agendar">
          <Botao>Agendar uma visita</Botao>
        </Link>
      </p>
    </div>
  )
}
