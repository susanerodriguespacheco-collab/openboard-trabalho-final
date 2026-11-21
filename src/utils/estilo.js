// Funções de apoio para o visual. Tudo é calculado a partir dos dados da vaga.

const coresAvatar = ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6"];

// Cor do ícone: escolhida pela primeira letra da empresa (sempre a mesma cor para a mesma empresa)
export function corDaEmpresa(empresa) {
    return coresAvatar[empresa.toUpperCase().charCodeAt(0) % coresAvatar.length];
}

// "Gestão" -> "gestao" (para usar como nome de classe CSS)
export function paraClasse(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, "-");
}
