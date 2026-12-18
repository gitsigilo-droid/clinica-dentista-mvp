import Botao from './Botao'

export default function CampoBusca({ valor, aoMudar, placeholder = 'Buscar...' }) {
  return (
    <form className="busca" role="search" onSubmit={(e) => e.preventDefault()}>
      <input
        type="search"
        value={valor}
        onChange={(e) => aoMudar(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <Botao type="submit">Buscar</Botao>
    </form>
  )
}
