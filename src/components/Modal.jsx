import { useEffect } from 'react'
import Botao from './Botao'

// Modal de confirmação para ações críticas (ex.: cancelar consulta).
export default function Modal({ aberto, titulo, children, textoConfirmar = 'Confirmar', aoConfirmar, aoFechar }) {
  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e) => e.key === 'Escape' && aoFechar()
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto, aoFechar])

  if (!aberto) return null

  return (
    <div className="modal__fundo" onClick={aoFechar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{titulo}</h2>
        <div>{children}</div>
        <div className="modal__acoes">
          <Botao variante="secundario" onClick={aoFechar}>
            Voltar
          </Botao>
          <Botao variante="perigo" onClick={aoConfirmar}>
            {textoConfirmar}
          </Botao>
        </div>
      </div>
    </div>
  )
}
