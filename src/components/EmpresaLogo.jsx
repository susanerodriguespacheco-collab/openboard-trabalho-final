// Logo da empresa: iniciais com uma cor própria para cada empresa
const CORES = [
  { fundo: "#E0ECFF", texto: "#1D4ED8" }, // azul
  { fundo: "#DCF5E7", texto: "#15803D" }, // verde
  { fundo: "#FDE7D9", texto: "#C2410C" }, // laranja
  { fundo: "#EDE4FF", texto: "#6D28D9" }, // roxo
  { fundo: "#FCE4EC", texto: "#BE185D" }, // rosa
  { fundo: "#D9F3F4", texto: "#0E7490" }, // azul-esverdeado
  { fundo: "#FDF3C8", texto: "#A16207" }, // amarelo
  { fundo: "#E6E9EF", texto: "#334155" }, // cinza
];

// "Tech Solutions" -> "TS" | "Stark Inc" -> "SI" | "Google" -> "GO"
function iniciais(nome = "") {
  const palavras = nome.trim().split(/\s+/).filter(Boolean);
  if (palavras.length === 0) return "?";
  if (palavras.length === 1) return palavras[0].slice(0, 2).toUpperCase();
  return (palavras[0][0] + palavras[1][0]).toUpperCase();
}

// A mesma empresa sempre recebe a mesma cor
function corDaEmpresa(nome = "") {
  let soma = 0;
  for (const letra of nome.toLowerCase()) soma += letra.charCodeAt(0);
  return CORES[soma % CORES.length];
}

function EmpresaLogo({ nome }) {
  const cor = corDaEmpresa(nome);
  return (
    <div
      className="card__avatar"
      style={{ backgroundColor: cor.fundo, color: cor.texto }}
      aria-hidden="true"
    >
      {iniciais(nome)}
    </div>
  );
}

export default EmpresaLogo;