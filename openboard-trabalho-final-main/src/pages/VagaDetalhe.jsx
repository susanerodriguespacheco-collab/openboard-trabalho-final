import { useState } from "react";
import { Link, useParams } from "react-router";
import vagalist from "../data/vaga.js";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { corDaEmpresa } from "../utils/estilo.js";

function VagaDetalhe() {
    const { id } = useParams();
    // Guarda o id da vaga em que o usuário se candidatou
    const [candidatouId, setCandidatouId] = useState(null);

    // Busca a vaga pelo id da URL (dados carregados de forma dinâmica)
    const posicao = vagalist.findIndex((item) => item.id === Number(id));
    const vaga = vagalist[posicao];

    if (!vaga) {
        return (
            <>
                <Header />
                <div className="pagina">
                    <div className="vazio">
                        <p className="vazio__titulo">Vaga com o ID {id} não encontrada</p>
                        <p>A vaga selecionada não existe.</p>
                        <Link className="btn" to="/home">Voltar para as vagas</Link>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    const inicial = vaga.empresa.charAt(0).toUpperCase();
    const candidatou = candidatouId === vaga.id;

    // Vaga anterior e próxima da lista (null quando não existe)
    const anterior = posicao > 0 ? vagalist[posicao - 1] : null;
    const proxima = posicao < vagalist.length - 1 ? vagalist[posicao + 1] : null;

    return (
        <>
            <Header />
            <div className="pagina">
                <Link to="/home" className="voltar">← Voltar para as vagas</Link>

                <div className="detalhe">
                    <div className="detalhe__topo">
                        <div className="card__avatar card__avatar--grande" style={{ backgroundColor: corDaEmpresa(vaga.empresa) }}>{inicial}</div>
                        <div>
                            <p className="card__empresa">{vaga.empresa}</p>
                            <h2>{vaga.cargo}</h2>
                            <span className="card__tempo">Publicada há {vaga.publicada}</span>
                        </div>
                    </div>

                    <div className="detalhe__grid">
                        <div><span>Salário</span><strong>{vaga.salario}</strong></div>
                        <div><span>Tipo</span><strong>{vaga.tipo}</strong></div>
                        <div><span>Área</span><strong>{vaga.area}</strong></div>
                        <div><span>Modelo</span><strong>{vaga.modelo}</strong></div>
                        <div><span>Localização</span><strong>{vaga.localizacao}</strong></div>
                    </div>

                    <h3>Sobre a vaga</h3>
                    <p className="detalhe__descricao">{vaga.descricao}</p>

                    {candidatou ? (
                        <p className="msg msg--sucesso">
                            Candidatura enviada! A {vaga.empresa} vai entrar em contato com você.
                        </p>
                    ) : (
                        <button className="btn cta" onClick={() => setCandidatouId(vaga.id)}>
                            Candidatar-se
                        </button>
                    )}
                </div>

                <nav className="detalhe__nav">
                    {anterior ? (
                        <Link className="btn btn--outline" to={`/vaga/${anterior.id}`}>← Vaga anterior</Link>
                    ) : <span />}
                    {proxima && (
                        <Link className="btn btn--outline" to={`/vaga/${proxima.id}`}>Próxima vaga →</Link>
                    )}
                </nav>
            </div>
            <Footer />
        </>
    );
}

export default VagaDetalhe;
