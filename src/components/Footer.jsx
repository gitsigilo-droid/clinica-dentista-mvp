import { Link } from 'react-router-dom'
import Icone from './Icone'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grade">
        <div>
          <strong className="footer__logo"><Icone nome="dente" tamanho={22} /> OdontoVida</strong>
          <p>Cuidado odontológico com agendamento online.</p>
        </div>
        <div>
          <h4>Navegue</h4>
          <Link to="/servicos">Serviços</Link>
          <Link to="/clinica">A clínica</Link>
          <Link to="/agendar">Agendar</Link>
        </div>
        <div>
          <h4>Atendimento</h4>
          <p>Segunda a sexta, das 8h às 18h</p>
          <p>Agendamento online a qualquer hora</p>
        </div>
      </div>
      <div className="container footer__base">
        <p>OdontoVida · Projeto acadêmico (MVP de Front-end Avançado). Dados fictícios, requisições simuladas com JSON local.</p>
        <p className="footer__links">
          <Link to="/privacidade">Política de Privacidade</Link>
          <button onClick={() => window.dispatchEvent(new Event('abrir-cookies'))}>Preferências de cookies</button>
          <Link to="/admin/login">Acesso administrativo</Link>
        </p>
      </div>
    </footer>
  )
}
