export default function Painel({ paisSelecionado, layers }) {
  return (
    <div className="painel">
      <h3>Informações</h3>
      {!paisSelecionado && <p>Selecione um país (modo “Selecionar país”).</p>}
      {paisSelecionado && (
        <>
          <div className="row"><strong>País:</strong> {paisSelecionado.name}</div>
          <div className="row"><strong>ISO:</strong> {paisSelecionado.iso}</div>
          {layers?.pib && (
            <div className="row">
              <strong>PIB:</strong> {formatGDP(paisSelecionado.gdp)}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function formatGDP(v) {
  if (v == null) return "—";
  return Intl.NumberFormat("pt-BR", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(v);
}