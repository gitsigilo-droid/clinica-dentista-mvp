import { createContext, useContext, useState } from 'react'
import { autenticar } from '../services/api'

const CHAVE = 'odontovida:sessao'
const AuthContext = createContext(null)

function lerSessao() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(lerSessao)

  // `permitidos`: perfis aceitos nesta tela de login (ex.: só administração).
  async function entrar(email, senha, permitidos) {
    const logado = await autenticar(email, senha)
    if (permitidos && !permitidos.includes(logado.perfil)) {
      throw new Error('E-mail ou senha incorretos.')
    }
    localStorage.setItem(CHAVE, JSON.stringify(logado))
    setUsuario(logado)
    return logado
  }

  function sair() {
    localStorage.removeItem(CHAVE)
    setUsuario(null)
  }

  return <AuthContext.Provider value={{ usuario, entrar, sair }}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
