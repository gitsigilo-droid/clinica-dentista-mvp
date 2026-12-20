import { useEffect, useMemo, useState } from 'react'
import { getTodosServicos, lerTodosServicos, salvarServico, alternarServico, excluirServico } from '../../services/api'
import { useCarregar } from '../../hooks'
import { formatarMoeda } from '../../utils'
import Loader from '../../components/Loader'
import Alerta from '../../components/Alerta'
import Botao from '../../components/Botao'
import Modal from '../../components/Modal'
import Tooltip from '../../components/Tooltip'
import CampoBusca from '../../components/CampoBusca'
import EstadoVazio from '../../components/EstadoVazio'
import FormularioServico from '../../components/FormularioServico'

export default function AdminServicos() {
  const { dados, carregando, erro } = useCarregar(getTodosServicos)
  const [lista, setLista] = useState([])
  const [busca, setBusca] = useState('')
  const [editando, setEditando] = useState(null) // null = fechado, {} = novo, objeto = edição
  const [excluindo, setExcluindo] = useState(null)
  const [aviso, setAviso] = useState('')

  useEffect(() => {
    if (dados) setLista(dados)
  }, [dados])

  const recarregar = () => setLista(lerTodosServicos())
  const categorias = useMemo(() => [...new Set(lista.map((s) => s.categoria))], [lista])
  const visiveis = lista.filter((s) =>
    `${s.nome} ${s.categoria}`.toLowerCase().includes(busca.trim().toLowerCase())
  )

  function salvar(dadosForm) {
    salvarServico(dadosForm)
    recarregar()
    setAviso(dadosForm.id ? 'Serviço atualizado.' : 'Serviço criado.')
    setEditando(null)
  }

  function alternar(s) {
    alternarServico(s.id)
    recarregar()
    setAviso(s.ativo === false ? `"${s.nome}" voltou a aparecer para os pacientes.` : `"${s.nome}" foi desativado e não aparece mais para os pacientes.`)
  }

  function confirmarExclusao() {
    excluirServico(excluindo.id)
    recarregar()
    setAviso(`"${excluindo.nome}" foi excluído.`)
    setExcluindo(null)
  }

  return (
    <>
      <div className="secao__topo">
        <h1>Serviços e preços</h1>
        {!editando && <Botao onClick={() => { setAviso(''); setEditando({}) }}>+ Novo serviço</Botao>}
      </div>

      {carregando && <Loader texto="Carregando serviços..." />}
      {erro && <Alerta tipo="erro" titulo="Erro ao carregar serviços">{erro}</Alerta>}
      {aviso && <Alerta tipo="sucesso" aoFechar={() => setAviso('')}>{aviso}</Alerta>}

      {editando && (
        <FormularioServico
          key={editando.id ?? 'novo'}
          inicial={editando.id ? editando : null}
          categorias={categorias}
          aoSalvar={salvar}
          aoCancelar={() => setEditando(null)}
        />
      )}

      {dados && (
        <>
          <CampoBusca valor={busca} aoMudar={setBusca} placeholder="Buscar por nome ou categoria" />
          {visiveis.length === 0 ? (
            <EstadoVazio titulo="Nenhum serviço encontrado" texto="Ajuste a busca ou crie um novo serviço." />
          ) : (
            <ul className="lista">
              {visiveis.map((s) => (
                <li key={s.id} className={`lista__item ${s.ativo === false ? 'lista__item--inativo' : ''}`}>
                  <div>
                    <strong>{s.icone} {s.nome}</strong>
                    <p>{s.categoria} · {s.duracao} min · {formatarMoeda(s.preco)}</p>
                  </div>
                  <div className="lista__acoes">
                    <Tooltip texto="Serviços inativos não aparecem para os pacientes.">
                      <label className="chave">
                        <input type="checkbox" checked={s.ativo !== false} onChange={() => alternar(s)} />
                        <span>{s.ativo === false ? 'Inativo' : 'Ativo'}</span>
                      </label>
                    </Tooltip>
                    <Botao variante="secundario" onClick={() => { setAviso(''); setEditando(s) }}>Editar</Botao>
                    <Botao variante="perigo" onClick={() => setExcluindo(s)}>Excluir</Botao>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <Modal
        aberto={!!excluindo}
        titulo="Excluir serviço?"
        textoConfirmar="Sim, excluir"
        aoConfirmar={confirmarExclusao}
        aoFechar={() => setExcluindo(null)}
      >
        {excluindo && <p>"{excluindo.nome}" será removido da lista. Consultas já feitas continuam nos relatórios. Para só esconder dos pacientes, use a chave Ativo.</p>}
      </Modal>
    </>
  )
}
