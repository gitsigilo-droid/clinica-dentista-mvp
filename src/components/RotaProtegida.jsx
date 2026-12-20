import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { paginaInicial } from '../utils'

export default function RotaProtegida({ perfil, children }) {
  const { usuario } = useAuth()
  const location = useLocation()

  if (!usuario) {
    return <Navigate to={perfil === 'admin' ? '/admin/login' : '/login'} replace state={{ de: location.pathname + location.search }} />
  }
  if (perfil && usuario.perfil !== perfil) {
    return <Navigate to={paginaInicial(usuario.perfil)} replace />
  }
  return children
}
