export default function Loader({ texto = 'Carregando...' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__roda" aria-hidden="true" />
      <p>{texto}</p>
    </div>
  )
}
