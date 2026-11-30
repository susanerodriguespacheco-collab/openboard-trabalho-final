import { useState } from "react";
import vagalist from "../data/vaga.js";
import grupos from "../data/filtros.js";
import VagaCard from "./VagaCard.jsx";

const filtrosVazios = { tipo: [], area: [], localizacao: [] };

function Vagas() {
    // Cada grupo guarda a lista de opções marcadas
    const [filtros, setFiltros] = useState(filtrosVazios);
    const [busca, setBusca] = useState("");
    const [mostrarFiltros, setMostrarFiltros] = useState(false);

    function alternarFiltro(campo, opcao) {
        const marcados = filtros[campo];
        const novos = marcados.includes(opcao)
            ? marcados.filter((item) => item !== opcao) // desmarca
            : [...marcados, opcao];                      // marca
        setFiltros({ ...filtros, [campo]: novos });
    }

    function limpar(e) {
        e.preventDefault();
        setFiltros(filtrosVazios);
        setBusca("");
    }

    const termo = busca.trim().toLowerCase();

    // AND entre grupos (every) / OR dentro do grupo (includes)  
    // filter: percorre a lista de vagas e retorna uma nova lista
    // contendo somente as vagas que atendem aos critérios.
    // every: verifica se todas as condições dos filtros são atendidas.
    // Retorna verdadeiro (true) ou falso (false).
    // Deixa o código mais simples, legível e compacto.
    const vagasFiltradas = vagalist.filter((vaga) => {
        const passaFiltros = grupos.every((grupo) => {
            const marcados = filtros[grupo.campo];
            return marcados.length === 0 || marcados.includes(vaga[grupo.campo]);
        });
        const passaBusca =
            termo === "" ||
            vaga.cargo.toLowerCase().includes(termo) ||
            vaga.empresa.toLowerCase().includes(termo);
        return passaFiltros && passaBusca;
    });

    const totalMarcados = grupos.reduce((soma, g) => soma + filtros[g.campo].length, 0);
    const qtd = vagasFiltradas.length;

    return (
        <>
            <main>
                <div className="conteudo__header">
                    <h2>Últimas vagas</h2>
                    <span>{qtd} {qtd === 1 ? "vaga" : "vagas"} · atualizado agora</span>
                </div>

                <input
                    className="form__input busca"
                    type="search"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    placeholder="Buscar por cargo ou empresa"
                />

                <button
                    className="btn btn--outline btn--filtros"
                    onClick={() => setMostrarFiltros(!mostrarFiltros)}
                >
                    {mostrarFiltros ? "Esconder filtros" : "Mostrar filtros"}
                    {totalMarcados > 0 && ` (${totalMarcados})`}
                </button>

                {qtd === 0 ? (
                    <div className="vazio">
                        <span className="vazio__icone">🔍</span>
                        <p className="vazio__titulo">Nenhuma vaga encontrada</p>
                        <p>Tente remover alguns filtros.</p>
                        <button className="btn" onClick={limpar}>Limpar filtros</button>
                    </div>
                ) : (
                    vagasFiltradas.map((vaga, indice) => (
                        <VagaCard
                            key={vaga.id}
                            id={vaga.id}
                            empresa={vaga.empresa}
                            cargo={vaga.cargo}
                            salario={vaga.salario}
                            tipo={vaga.tipo}
                            area={vaga.area}
                            localizacao={vaga.localizacao}
                            modelo={vaga.modelo}
                            publicada={vaga.publicada}
                            ordem={indice}
                        />
                    ))
                )}
            </main>

            <aside className={mostrarFiltros ? "aberto" : ""}>
                <div className="conteudo__header">
                    <h3>Filtros</h3>
                    <a id="btn-limpar" href="#" onClick={limpar}>limpar</a>
                </div>

                {grupos.map((grupo) => (
                    <div className="conteudo__filter" key={grupo.campo}>
                        <p>{grupo.titulo}</p>
                        {grupo.opcoes.map((opcao) => (
                            <label key={opcao}>
                                <input
                                    type="checkbox"
                                    checked={filtros[grupo.campo].includes(opcao)}
                                    onChange={() => alternarFiltro(grupo.campo, opcao)}
                                />{" "}
                                {opcao}
                            </label>
                        ))}
                    </div>
                ))}
            </aside>
        </>
    );
}

export default Vagas;
