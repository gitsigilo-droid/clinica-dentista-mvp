import Icone from './Icone'

const icones = { sucesso: 'sucesso', erro: 'erro', aviso: 'aviso', info: 'info' }

export default function Alerta({ tipo = 'info', titulo, children, aoFechar }) {
  return (
    <div className={`alerta alerta--${tipo}`} role={tipo === 'erro' ? 'alert' : 'status'}>
      <span className="alerta__icone"><Icone nome={icones[tipo]} /></span>
      <div className="alerta__texto">
        {titulo && <strong>{titulo}</strong>}
        <div>{children}</div>
      </div>
      {aoFechar && (
        <button className="alerta__fechar" onClick={aoFechar} aria-label="Fechar aviso">
          <Icone nome="fechar" tamanho={16} />
        </button>
      )}
    </div>
  )
}
