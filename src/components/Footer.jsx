import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>OdontoVida · Projeto acadêmico (MVP de Front-end Avançado)</p>
        <p>Os dados são fictícios e as requisições são simuladas com JSON local.</p>
        <p className="footer__links">
          <Link to="/privacidade">Política de Privacidade</Link>
          <button onClick={() => window.dispatchEvent(new Event('abrir-cookies'))}>Preferências de cookies</button>
          <Link to="/admin/login">Acesso administrativo</Link>
        </p>
      </div>
    </footer>
  )
}
