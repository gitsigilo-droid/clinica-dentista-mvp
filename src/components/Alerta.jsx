const icones = { sucesso: '✅', erro: '⚠️', aviso: '💡', info: 'ℹ️' }

export default function Alerta({ tipo = 'info', titulo, children, aoFechar }) {
  return (
    <div className={`alerta alerta--${tipo}`} role={tipo === 'erro' ? 'alert' : 'status'}>
      <span aria-hidden="true">{icones[tipo]}</span>
      <div className="alerta__texto">
        {titulo && <strong>{titulo}</strong>}
        <div>{children}</div>
      </div>
      {aoFechar && (
        <button className="alerta__fechar" onClick={aoFechar} aria-label="Fechar aviso">
          ✕
        </button>
      )}
    </div>
  )
}
