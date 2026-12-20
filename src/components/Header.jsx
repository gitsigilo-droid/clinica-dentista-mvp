import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Icone from './Icone'

function linksDo(usuario) {
  const base = [
    { para: '/', rotulo: 'Início' },
    { para: '/servicos', rotulo: 'Serviços' },
    { para: '/clinica', rotulo: 'A clínica' },
  ]
  if (usuario?.perfil === 'admin') return [...base, { para: '/admin', rotulo: 'Administração' }]
  if (usuario?.perfil === 'dentista') return [...base, { para: '/painel', rotulo: 'Painel' }]
  return [
    ...base,
    { para: '/agendar', rotulo: 'Agendar' },
    ...(usuario ? [{ para: '/meus-agendamentos', rotulo: 'Meus agendamentos' }] : []),
  ]
}

export default function Header() {
  const [aberto, setAberto] = useState(false)
  const { usuario, sair } = useAuth()
  const navigate = useNavigate()
  const fechar = () => setAberto(false)

  function aoSair() {
    sair()
    fechar()
    navigate('/')
  }

  return (
    <header className="header">
      <div className="container header__barra">
        <Link to="/" className="header__logo" onClick={fechar}>
          <Icone nome="dente" tamanho={24} /> OdontoVida
        </Link>
        <button
          className="header__menu"
          aria-label="Abrir menu"
          aria-expanded={aberto}
          onClick={() => setAberto(!aberto)}
        >
          <Icone nome={aberto ? 'fechar' : 'menu'} tamanho={24} />
        </button>
        <nav className={`header__nav ${aberto ? 'header__nav--aberto' : ''}`}>
          {linksDo(usuario).map((l) => (
            <NavLink
              key={l.para}
              to={l.para}
              end={l.para === '/'}
              onClick={fechar}
              className={({ isActive }) => (isActive ? 'ativo' : '')}
            >
              {l.rotulo}
            </NavLink>
          ))}
          {usuario ? (
            <span className="header__usuario">
              <span>Olá, {usuario.nome.split(' ')[0]}</span>
              <button className="header__sair" onClick={aoSair}>Sair</button>
            </span>
          ) : (
            <NavLink to="/login" onClick={fechar} className={({ isActive }) => `header__entrar ${isActive ? 'ativo' : ''}`}>
              Entrar
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}
