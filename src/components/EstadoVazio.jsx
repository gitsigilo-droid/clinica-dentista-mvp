import Botao from './Botao'

export default function EstadoVazio({ titulo, texto, rotuloAcao, aoClicar }) {
  return (
    <div className="vazio">
      <div aria-hidden="true" className="vazio__icone">🔍</div>
      <h3>{titulo}</h3>
      <p>{texto}</p>
      {aoClicar && (
        <Botao variante="secundario" onClick={aoClicar}>
          {rotuloAcao}
        </Botao>
      )}
    </div>
  )
}
