import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { paginaInicial } from '../utils'
import Botao from './Botao'
import Alerta from './Alerta'

// Formulário de login reutilizado pelo acesso comum e pelo acesso administrativo.
export default function FormularioLogin({ titulo, subtitulo, permitidos }) {
  const { usuario, entrar } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  if (usuario) return <Navigate to={paginaInicial(usuario.perfil)} replace />

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    if (!email.trim() || !senha) {
      setErro('Preencha e-mail e senha.')
      return
    }
    setEnviando(true)
    try {
      const logado = await entrar(email, senha, permitidos)
      const padrao = logado.perfil === 'paciente' ? '/meus-agendamentos' : paginaInicial(logado.perfil)
      // Volta para a página que o usuário tentou abrir antes de fazer login.
      navigate(location.state?.de ?? padrao, { replace: true })
    } catch (err) {
      setErro(err.message)
      setEnviando(false)
    }
  }

  return (
    <div className="container formulario">
      <h1>{titulo}</h1>
      {subtitulo && <p className="dica">{subtitulo}</p>}
      {location.state?.de && <Alerta tipo="aviso">Faça login para acessar essa página.</Alerta>}
      <form onSubmit={enviar} noValidate>
        <div className="campo">
          <label htmlFor="email">E-mail</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
        </div>
        <div className="campo">
          <label htmlFor="senha">Senha</label>
          <input id="senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="current-password" />
        </div>
        {erro && <Alerta tipo="erro">{erro}</Alerta>}
        <Botao type="submit" carregando={enviando}>Entrar</Botao>
      </form>
    </div>
  )
}
