import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { para: '/', rotulo: 'Início' },
  { para: '/servicos', rotulo: 'Serviços' },
  { para: '/agendar', rotulo: 'Agendar' },
  { para: '/meus-agendamentos', rotulo: 'Meus agendamentos' },
]

export default function Header() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="header">
      <div className="container header__barra">
        <Link to="/" className="header__logo" onClick={() => setAberto(false)}>
          <span aria-hidden="true">🦷</span> Sorriso Claro
        </Link>
        <button
          className="header__menu"
          aria-label="Abrir menu"
          aria-expanded={aberto}
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? '✕' : '☰'}
        </button>
        <nav className={`header__nav ${aberto ? 'header__nav--aberto' : ''}`}>
          {links.map((l) => (
            <NavLink
              key={l.para}
              to={l.para}
              end={l.para === '/'}
              onClick={() => setAberto(false)}
              className={({ isActive }) => (isActive ? 'ativo' : '')}
            >
              {l.rotulo}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
