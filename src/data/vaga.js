// Lista de vagas usada em todo o site.
// Os campos tipo, area e localizacao são os mesmos valores dos filtros.
const vagaslist = [
    {
        id: 1,
        empresa: "Tech Solutions",
        cargo: "Engenheiro Full-stack",
        salario: "R$ 9.000,00",
        tipo: "Efetivo",
        area: "Engenharia",
        localizacao: "Santa Catarina",
        modelo: "Remoto",
        descricao: "Desenvolvimento de APIs em Node.js e interfaces em React para a plataforma de pagamentos da empresa.",
        publicada: "2h",
    },
    {
        id: 2,
        empresa: "Stark Inc",
        cargo: "Desenvolvedor Front-end",
        salario: "R$ 7.000,00",
        tipo: "Efetivo",
        area: "Engenharia",
        localizacao: "São Paulo",
        modelo: "Híbrido",
        descricao: "Criação de telas em React com foco em performance e acessibilidade, trabalhando junto ao time de design.",
        publicada: "5h",
    },
    {
        id: 3,
        empresa: "Nuvem Labs",
        cargo: "Estagiário de Desenvolvimento",
        salario: "R$ 1.800,00",
        tipo: "Estágio",
        area: "Engenharia",
        localizacao: "Santa Catarina",
        modelo: "Presencial",
        descricao: "Apoio no desenvolvimento de funcionalidades web, testes e documentação, com mentoria de desenvolvedores seniores.",
        publicada: "1d",
    },
    {
        id: 4,
        empresa: "Pixel Studio",
        cargo: "Product Designer",
        salario: "R$ 6.500,00",
        tipo: "Efetivo",
        area: "Design",
        localizacao: "Rio Grande do Sul",
        modelo: "Remoto",
        descricao: "Pesquisa com usuários, protótipos no Figma e evolução do design system do produto.",
        publicada: "1d",
    },
    {
        id: 5,
        empresa: "Criativa",
        cargo: "Estagiário de UI Design",
        salario: "R$ 1.500,00",
        tipo: "Estágio",
        area: "Design",
        localizacao: "São Paulo",
        modelo: "Híbrido",
        descricao: "Criação de peças visuais e telas para aplicativos, com apoio do time de produto.",
        publicada: "2d",
    },
    {
        id: 6,
        empresa: "Gestar",
        cargo: "Gerente de Projetos",
        salario: "R$ 11.000,00",
        tipo: "Efetivo",
        area: "Gestão",
        localizacao: "Santa Catarina",
        modelo: "Presencial",
        descricao: "Planejamento de sprints, acompanhamento de entregas e comunicação com clientes.",
        publicada: "3d",
    },
    {
        id: 7,
        empresa: "Orbital",
        cargo: "Analista de Suporte",
        salario: "R$ 2.200,00",
        tipo: "Meio período",
        area: "Engenharia",
        localizacao: "Rio Grande do Sul",
        modelo: "Remoto",
        descricao: "Atendimento técnico aos clientes, abertura de chamados e testes de correções.",
        publicada: "4d",
    },
    {
        id: 8,
        empresa: "Lumen",
        cargo: "Assistente de Produto",
        salario: "R$ 2.000,00",
        tipo: "Meio período",
        area: "Gestão",
        localizacao: "São Paulo",
        modelo: "Híbrido",
        descricao: "Organização do backlog, escrita de histórias de usuário e apoio nas reuniões de produto.",
        publicada: "5d",
    },
];

// Vagas publicadas pelo formulário ficam salvas no navegador (localStorage)
const CHAVE = "vagasPublicadas";

function lerSalvas() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE)) || [];
    } catch {
        return [];
    }
}

// Junta as vagas salvas com as fixas (mais recentes primeiro)
vagaslist.unshift(...lerSalvas());

// Salva uma nova vaga e devolve ela com id e tempo de publicação
export function salvarVaga(dados) {
    const maiorId = vagaslist.reduce((maior, v) => Math.max(maior, v.id), 0);
    const nova = { ...dados, id: maiorId + 1, publicada: "agora" };

    const salvas = lerSalvas();
    salvas.unshift(nova);
    localStorage.setItem(CHAVE, JSON.stringify(salvas));

    vagaslist.unshift(nova);
    return nova;
}

export default vagaslist;
