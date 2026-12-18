// Botão com estilo próprio, variantes e animação de clique (ver Botao em components.css).
export default function Botao({
  children,
  variante = 'primario',
  carregando = false,
  disabled = false,
  type = 'button',
  ...resto
}) {
  return (
    <button
      type={type}
      className={`botao botao--${variante}`}
      disabled={disabled || carregando}
      {...resto}
    >
      {carregando && <span className="botao__spinner" aria-hidden="true" />}
      {carregando ? 'Aguarde...' : children}
    </button>
  )
}
