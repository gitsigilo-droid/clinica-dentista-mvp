import { NavLink, Outlet } from 'react-router-dom'
import Icone from '../../components/Icone'

const ITENS = [
  { para: '/admin', icone: 'relatorios', rotulo: 'Relatórios', fim: true },
  { para: '/admin/agendamentos', icone: 'agenda', rotulo: 'Agendamentos' },
  { para: '/admin/servicos', icone: 'dente', rotulo: 'Serviços e preços' },
]

export default function AdminLayout() {
  return (
    <div className="admin">
      <aside className="lateral" aria-label="Menu da administração">
        <nav>
          {ITENS.map((i) => (
            <NavLink key={i.para} to={i.para} end={i.fim} className={({ isActive }) => `lateral__item ${isActive ? 'ativo' : ''}`}>
              <span className="lateral__icone"><Icone nome={i.icone} /></span>
              <span className="lateral__rotulo">{i.rotulo}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="admin__conteudo">
        <Outlet />
      </div>
    </div>
  )
}
