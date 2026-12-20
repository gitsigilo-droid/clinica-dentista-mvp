import { useState } from 'react'
import Botao from './Botao'

const VAZIO = { nome: '', categoria: '', preco: '', duracao: '', icone: '🦷', descricao: '', detalhes: '' }

// Formulário de criação e edição de serviço (usado na administração).
export default function FormularioServico({ inicial, categorias, aoSalvar, aoCancelar }) {
  const [form, setForm] = useState(inicial ? { ...VAZIO, ...inicial } : VAZIO)
  const [erros, setErros] = useState({})

  const mudar = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErros({ ...erros, [e.target.name]: undefined })
  }

  function enviar(e) {
    e.preventDefault()
    const novos = {}
    if (form.nome.trim().length < 3) novos.nome = 'Informe o nome do serviço.'
    if (!form.categoria.trim()) novos.categoria = 'Informe a categoria.'
    if (!(Number(form.preco) > 0)) novos.preco = 'Informe um preço maior que zero.'
    if (!(Number(form.duracao) > 0)) novos.duracao = 'Informe a duração em minutos.'
    if (form.descricao.trim().length < 10) novos.descricao = 'Escreva uma descrição curta (mínimo 10 letras).'
    setErros(novos)
    if (Object.keys(novos).length) return
    aoSalvar({
      ...form,
      nome: form.nome.trim(),
      categoria: form.categoria.trim(),
      preco: Number(form.preco),
      duracao: Number(form.duracao),
      descricao: form.descricao.trim(),
      detalhes: form.detalhes.trim(),
    })
  }

  const campo = (nome, rotulo, extra = {}) => (
    <div className={`campo ${erros[nome] ? 'campo--erro' : ''}`}>
      <label htmlFor={`s-${nome}`}>{rotulo}</label>
      <input id={`s-${nome}`} name={nome} value={form[nome]} onChange={mudar} {...extra} />
      {erros[nome] && <small role="alert">{erros[nome]}</small>}
    </div>
  )

  return (
    <form className="painel-bloco form-servico" onSubmit={enviar} noValidate>
      <h2>{inicial ? 'Editar serviço' : 'Novo serviço'}</h2>
      <div className="form-servico__grade">
        {campo('nome', 'Nome')}
        <div className={`campo ${erros.categoria ? 'campo--erro' : ''}`}>
          <label htmlFor="s-categoria">Categoria</label>
          <input id="s-categoria" name="categoria" list="lista-categorias" value={form.categoria} onChange={mudar} />
          <datalist id="lista-categorias">
            {categorias.map((c) => <option key={c} value={c} />)}
          </datalist>
          {erros.categoria && <small role="alert">{erros.categoria}</small>}
        </div>
        {campo('preco', 'Preço (R$)', { type: 'number', min: 0, step: '10', inputMode: 'decimal' })}
        {campo('duracao', 'Duração (min)', { type: 'number', min: 0, step: '5' })}
        {campo('icone', 'Ícone (emoji)', { maxLength: 4 })}
      </div>
      <div className={`campo ${erros.descricao ? 'campo--erro' : ''}`}>
        <label htmlFor="s-descricao">Descrição curta</label>
        <input id="s-descricao" name="descricao" value={form.descricao} onChange={mudar} />
        {erros.descricao && <small role="alert">{erros.descricao}</small>}
      </div>
      <div className="campo">
        <label htmlFor="s-detalhes">Detalhes (página do serviço)</label>
        <textarea id="s-detalhes" name="detalhes" rows="3" value={form.detalhes} onChange={mudar} />
      </div>
      <div className="lista__acoes">
        <Botao type="submit">Salvar</Botao>
        <Botao variante="secundario" onClick={aoCancelar}>Cancelar</Botao>
      </div>
    </form>
  )
}
