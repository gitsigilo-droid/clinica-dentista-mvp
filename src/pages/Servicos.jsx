import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import CampoBusca from '../components/CampoBusca'
import CartaoServico from '../components/CartaoServico'
import Loader from '../components/Loader'
import Alerta from '../components/Alerta'
import EstadoVazio from '../components/EstadoVazio'
import { getServicos } from '../services/api'
import { useCarregar } from '../hooks'

export default function Servicos() {
  const [params, setParams] = useSearchParams()
  const busca = params.get('q') ?? ''
  const categoria = params.get('categoria') ?? 'Todas'
  // Abrir /servicos?erro=1 força uma falha, para demonstrar a mensagem de erro.
  const falhar = params.get('erro') === '1'

  const { dados, carregando, erro } = useCarregar(() => getServicos({ falhar }), [falhar])

  const categorias = useMemo(
    () => ['Todas', ...new Set((dados ?? []).map((s) => s.categoria))],
    [dados]
  )

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return (dados ?? []).filter(
      (s) =>
        (categoria === 'Todas' || s.categoria === categoria) &&
        (s.nome.toLowerCase().includes(termo) || s.descricao.toLowerCase().includes(termo))
    )
  }, [dados, busca, categoria])

  function atualizar(chave, valor) {
    const novo = new URLSearchParams(params)
    if (valor && valor !== 'Todas') novo.set(chave, valor)
    else novo.delete(chave)
    setParams(novo, { replace: true })
  }

  function limpar() {
    setParams({}, { replace: true })
  }

  return (
    <div className="container">
      <h1>Nossos serviços</h1>
      <CampoBusca valor={busca} aoMudar={(v) => atualizar('q', v)} placeholder="Buscar serviço (ex.: clareamento)" />

      {dados && (
        <div className="filtros" role="group" aria-label="Filtrar por categoria">
          {categorias.map((c) => (
            <button
              key={c}
              className={`chip ${c === categoria ? 'chip--ativo' : ''}`}
              onClick={() => atualizar('categoria', c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {carregando && <Loader texto="Carregando serviços..." />}
      {erro && (
        <Alerta tipo="erro" titulo="Erro ao carregar dados">
          {erro} Tente recarregar a página.
        </Alerta>
      )}
      {dados && filtrados.length === 0 && (
        <EstadoVazio
          titulo="Nenhum serviço encontrado"
          texto="Tente outro termo de busca ou remova os filtros."
          rotuloAcao="Limpar filtros"
          aoClicar={limpar}
        />
      )}
      {dados && filtrados.length > 0 && (
        <div className="grade">
          {filtrados.map((s) => (
            <CartaoServico key={s.id} servico={s} />
          ))}
        </div>
      )}
    </div>
  )
}
