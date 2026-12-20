import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { paginaInicial } from '../utils'

// Só renderiza a página se houver login (e o perfil certo, quando pedido).
export default function RotaProtegida({ perfil, children }) {
  const { usuario } = useAuth()
  const location = useLocation()

  if (!usuario) {
    // Guarda de onde veio, para voltar depois do login.
    return <Navigate to={perfil === 'admin' ? '/admin/login' : '/login'} replace state={{ de: location.pathname + location.search }} />
  }
  if (perfil && usuario.perfil !== perfil) {
    return <Navigate to={paginaInicial(usuario.perfil)} replace />
  }
  return children
}
