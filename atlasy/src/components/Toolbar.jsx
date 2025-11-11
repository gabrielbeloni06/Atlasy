export default function Toolbar({ layers, toggleLayer, modo, setModo }) {
  return (
    <div className="toolbar">
      <div className="group">
        <span className="label">Camadas</span>
        <button
          className={layers.pib ? "active" : ""}
          onClick={() => toggleLayer("pib")}
        >
          PIB
        </button>
        <button
          className={layers.voos ? "active" : ""}
          onClick={() => toggleLayer("voos")}
        >
          Voos
        </button>
        <button
          className={layers.clima ? "active" : ""}
          onClick={() => toggleLayer("clima")}
        >
          Clima
        </button>
        <button
          className={layers.nuvem ? "active" : ""}
          onClick={() => toggleLayer("nuvem")}
        >
          Nuvens
        </button>
      </div>

      <div className="group">
        <span className="label">Modo</span>
        <button
          className={modo === "selecionar" ? "active" : ""}
          onClick={() => setModo("selecionar")}
        >
          Selecionar país
        </button>
        <button
          className={modo === "explorar" ? "active" : ""}
          onClick={() => setModo("explorar")}
        >
          Explorar
        </button>
      </div>
    </div>
  );
}