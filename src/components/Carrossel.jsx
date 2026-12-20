import { useEffect, useState } from 'react'
import Icone from './Icone'

export default function Carrossel({ itens, intervalo = 5000 }) {
  const [atual, setAtual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const total = itens.length

  const ir = (i) => setAtual((i + total) % total)

  useEffect(() => {
    if (pausado || total < 2) return
    const id = setInterval(() => setAtual((i) => (i + 1) % total), intervalo)
    return () => clearInterval(id)
  }, [pausado, total, intervalo])

  function aoTeclar(e) {
    if (e.key === 'ArrowLeft') ir(atual - 1)
    if (e.key === 'ArrowRight') ir(atual + 1)
  }

  return (
    <div
      className="carrossel"
      role="group"
      aria-roledescription="carrossel"
      aria-label="Fotos da clínica"
      tabIndex={0}
      onKeyDown={aoTeclar}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <div className="carrossel__trilho" style={{ transform: `translateX(-${atual * 100}%)` }}>
        {itens.map((f, i) => (
          <figure key={f.id} className="carrossel__slide" aria-hidden={i !== atual}>
            <img src={f.arquivo} alt={f.titulo} loading={i === 0 ? 'eager' : 'lazy'} />
            <figcaption>
              <strong>{f.titulo}</strong>
              <span>{f.descricao}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {total > 1 && (
        <>
          <button className="carrossel__seta carrossel__seta--esq" onClick={() => ir(atual - 1)} aria-label="Foto anterior">
            <Icone nome="anterior" tamanho={22} />
          </button>
          <button className="carrossel__seta carrossel__seta--dir" onClick={() => ir(atual + 1)} aria-label="Próxima foto">
            <Icone nome="proximo" tamanho={22} />
          </button>
          <div className="carrossel__pontos">
            {itens.map((f, i) => (
              <button
                key={f.id}
                className={`carrossel__ponto ${i === atual ? 'carrossel__ponto--ativo' : ''}`}
                onClick={() => ir(i)}
                aria-label={`Ver foto ${i + 1}: ${f.titulo}`}
                aria-current={i === atual}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
