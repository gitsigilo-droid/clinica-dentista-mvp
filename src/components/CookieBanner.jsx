import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Botao from './Botao'

const CHAVE = 'odontovida:cookies'

function lerEscolha() {
  try {
    return localStorage.getItem(CHAVE)
  } catch {
    return null
  }
}

export default function CookieBanner() {
  const [aberto, setAberto] = useState(() => lerEscolha() === null)

  useEffect(() => {
    const reabrir = () => setAberto(true)
    window.addEventListener('abrir-cookies', reabrir)
    return () => window.removeEventListener('abrir-cookies', reabrir)
  }, [])

  function escolher(valor) {
    try {
      localStorage.setItem(CHAVE, valor)
    } catch {
      /* sem armazenamento disponível */
    }
    setAberto(false)
  }

  if (!aberto) return null

  return (
    <div className="cookies" role="dialog" aria-label="Aviso de cookies">
      <p>
        Usamos o armazenamento do seu navegador para manter você logado e guardar seus agendamentos.
        Não usamos cookies de publicidade nem de rastreamento. Veja os detalhes na{' '}
        <Link to="/privacidade">Política de Privacidade</Link>.
      </p>
      <div className="cookies__acoes">
        <Botao variante="secundario" onClick={() => escolher('essenciais')}>Só o essencial</Botao>
        <Botao onClick={() => escolher('aceitos')}>Aceitar</Botao>
      </div>
    </div>
  )
}
