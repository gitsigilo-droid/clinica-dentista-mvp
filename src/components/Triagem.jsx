import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTriagem, getServicos } from '../services/api'
import { useCarregar } from '../hooks'
import Botao from './Botao'
import Loader from './Loader'

// Diferencial do projeto: o paciente escolhe o que sente e recebe uma sugestão de serviço.
export default function Triagem() {
  const navigate = useNavigate()
  const [escolha, setEscolha] = useState(null)
  const [sugestoes, setSugestoes] = useState(null)
  const [buscando, setBuscando] = useState(false)
  const { dados: opcoes, carregando } = useCarregar(getTriagem)

  async function sugerir(id) {
    setEscolha(id)
    setBuscando(true)
    const todos = await getServicos({ atraso: 500 })
    setSugestoes(todos.filter((s) => s.sintomas.includes(id)))
    setBuscando(false)
  }

  if (carregando) return <Loader texto="Preparando a triagem..." />

  return (
    <section className="triagem" aria-labelledby="titulo-triagem">
      <h2 id="titulo-triagem">O que você está sentindo?</h2>
      <p>Escolha uma opção e sugerimos o serviço mais indicado. Não substitui a avaliação do dentista.</p>
      <div className="triagem__opcoes">
        {opcoes.map((o) => (
          <button
            key={o.id}
            className={`chip ${escolha === o.id ? 'chip--ativo' : ''}`}
            onClick={() => sugerir(o.id)}
            aria-pressed={escolha === o.id}
          >
            {o.rotulo}
          </button>
        ))}
      </div>

      {buscando && <Loader texto="Buscando sugestões..." />}

      {!buscando && sugestoes && (
        <ul className="triagem__resultado">
          {sugestoes.map((s) => (
            <li key={s.id}>
              <span>
                {s.icone} <strong>{s.nome}</strong>
              </span>
              <Botao variante="secundario" onClick={() => navigate(`/servicos/${s.id}`)}>
                Saiba mais
              </Botao>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
