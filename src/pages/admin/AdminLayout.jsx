import { NavLink, Outlet } from 'react-router-dom'

const ITENS = [
  { para: '/admin', icone: '📊', rotulo: 'Relatórios', fim: true },
  { para: '/admin/agendamentos', icone: '📅', rotulo: 'Agendamentos' },
  { para: '/admin/servicos', icone: '🦷', rotulo: 'Serviços e preços' },
]

// Lateral recolhida (só ícones) que abre ao passar o mouse ou ao navegar por teclado.
export default function AdminLayout() {
  return (
    <div className="admin">
      <aside className="lateral" aria-label="Menu da administração">
        <nav>
          {ITENS.map((i) => (
            <NavLink key={i.para} to={i.para} end={i.fim} className={({ isActive }) => `lateral__item ${isActive ? 'ativo' : ''}`}>
              <span className="lateral__icone" aria-hidden="true">{i.icone}</span>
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
