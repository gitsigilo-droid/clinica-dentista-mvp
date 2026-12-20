export default function CartaoResumo({ rotulo, valor, nota, destaque = false }) {
  return (
    <div className={`resumo ${destaque ? 'resumo--destaque' : ''}`}>
      <strong>{valor}</strong>
      <span>{rotulo}</span>
      {nota && <small>{nota}</small>}
    </div>
  )
}
