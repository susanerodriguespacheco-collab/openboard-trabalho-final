import { Link } from "react-router";

// Pares de cor: fundo claro + letra escura do mesmo tom
const cores = [
    { fundo: "#fce7f3", texto: "#be185d" }, // rosa
    { fundo: "#e2e8f0", texto: "#334155" }, // cinza
    { fundo: "#dcfce7", texto: "#15803d" }, // verde
    { fundo: "#ede9fe", texto: "#6d28d9" }, // roxo
    { fundo: "#cffafe", texto: "#0e7490" }, // ciano
    { fundo: "#fef3c7", texto: "#b45309" }, // amarelo
    { fundo: "#dbeafe", texto: "#1d4ed8" }, // azul
    { fundo: "#ffedd5", texto: "#c2410c" }, // laranja
];

// Duas iniciais: "Tech Solutions" -> "TS" / "Criativa" -> "CR"
function iniciais(empresa) {
    const palavras = empresa.trim().split(" ");
    if (palavras.length >= 2) {
        return (palavras[0].charAt(0) + palavras[1].charAt(0)).toUpperCase();
    }
    return empresa.slice(0, 2).toUpperCase();
}

// A mesma empresa sempre recebe a mesma cor
function corDaEmpresa(empresa) {
    let soma = 0;
    for (const letra of empresa) soma += letra.charCodeAt(0);
    return cores[soma % cores.length];
}

function VagaCard({ id, empresa, cargo, salario, tipo, area, localizacao, modelo, publicada }) {
    // Ícone: primeira letra do nome da empresa, calculada a partir do dado
    const inicial = empresa.charAt(0).toUpperCase();
    const cor = corDaEmpresa(empresa);

    return (
        <div className="card">
            <div
                className="card__avatar"
                style={{
                    backgroundColor: cor.fundo,
                    color: cor.texto,
                    width: "56px",
                    height: "56px",
                    borderRadius: "14px",
                    fontSize: "22px",
                    fontWeight: "bold",
                    fontFamily: "Arial, Helvetica, sans-serif",
                    letterSpacing: "0.5px",
                    boxShadow: "none",
                }}
            >
                {inicial}
            </div>

            <div className="card__text">
                <p className="card__empresa">{empresa}</p>
                <h3 className="card__cargo">{cargo}</h3>
                <div className="card__tags">
                    <span className="tag tag--destaque">{salario}</span>
                    <span className="tag">{tipo}</span>
                    <span className="tag">{area}</span>
                    <span className="tag">{modelo}</span>
                    <span className="tag">{localizacao}</span>
                </div>
            </div>

            <div className="card__actions">
                <span className="card__tempo">{publicada}</span>
                <Link className="btn btn--small" to={`/vaga/${id}`}>Ver vaga</Link>
            </div>
        </div>
    );
}

export default VagaCard;