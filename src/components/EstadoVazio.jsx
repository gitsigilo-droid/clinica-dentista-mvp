import Botao from './Botao'
import Icone from './Icone'

export default function EstadoVazio({ titulo, texto, rotuloAcao, aoClicar }) {
  return (
    <div className="vazio">
      <div className="vazio__icone"><Icone nome="busca" tamanho={40} /></div>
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
