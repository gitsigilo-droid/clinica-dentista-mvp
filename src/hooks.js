import { useEffect, useState } from 'react'

// Hook de dados: encapsula carregando / erro / dados para qualquer chamada simulada.
export function useCarregar(funcao, dependencias = []) {
  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro(null)
    funcao()
      .then((r) => ativo && setDados(r))
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false))
    return () => {
      ativo = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencias)

  return { dados, carregando, erro }
}
