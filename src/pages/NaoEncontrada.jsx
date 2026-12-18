import { useLocation, useNavigate } from 'react-router-dom'
import Botao from '../components/Botao'

export default function NaoEncontrada() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <div className="container nao-encontrada">
      <div className="nao-encontrada__codigo">404</div>
      <h1>Página não encontrada</h1>
      <p>O endereço <code>{pathname}</code> não existe.</p>
      <Botao onClick={() => navigate('/')}>Voltar ao início</Botao>
    </div>
  )
}
