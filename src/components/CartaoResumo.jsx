export default function CartaoResumo({ rotulo, valor, destaque = false }) {
  return (
    <div className={`resumo ${destaque ? 'resumo--destaque' : ''}`}>
      <strong>{valor}</strong>
      <span>{rotulo}</span>
    </div>
  )
}
