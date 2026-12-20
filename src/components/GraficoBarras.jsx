// Gráfico de barras em CSS puro. Cada barra é um botão que seleciona o mês.
export default function GraficoBarras({ dados, selecionado, aoSelecionar, formatar, rotuloDe }) {
  const maximo = Math.max(...dados.map((d) => d.valor), 1)

  return (
    <div className="barras" role="group" aria-label="Faturamento por mês">
      {dados.map((d) => (
        <button
          key={d.mes}
          className={`barra ${d.mes === selecionado ? 'barra--ativa' : ''}`}
          onClick={() => aoSelecionar(d.mes)}
          aria-pressed={d.mes === selecionado}
          aria-label={`${d.mes}: ${formatar(d.valor)}`}
        >
          <span className="barra__valor">{formatar(d.valor)}</span>
          <span className="barra__coluna" style={{ height: `${(d.valor / maximo) * 100}%` }} />
          <span className="barra__rotulo">{rotuloDe(d.mes)}</span>
        </button>
      ))}
    </div>
  )
}
