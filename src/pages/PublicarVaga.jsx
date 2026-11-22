import { useState } from "react";
import { useNavigate } from "react-router";
import { salvarVaga } from "../data/vaga.js";
import Header from "../components/Header";
import Footer from "../components/Footer";
import grupos from "../data/filtros.js";

// Função vazia: marca o lugar onde o envio ao servidor aconteceria (pedido do professor)
function salvar() {}

// Todos os campos de uma vaga, exceto id e publicada
const vagaVazia = {
    empresa: "",
    cargo: "",
    salario: "",
    tipo: "",
    area: "",
    localizacao: "",
    modelo: "",
    descricao: "",
};

function PublicarVaga() {
    const navigate = useNavigate();
    const [vaga, setVaga] = useState(vagaVazia);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");
    const [camposVazios, setCamposVazios] = useState([]);

    function alterar(e) {
        setVaga({ ...vaga, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();

        // Valida todos os campos
        const vazios = Object.keys(vaga).filter((campo) => vaga[campo].trim() === "");
        setCamposVazios(vazios);

        if (vazios.length > 0) {
            setErro("Preencha todos os campos antes de salvar.");
            setSucesso("");
            return;
        }

        salvar(vaga);      // envio ao servidor (vazio)
        salvarVaga(vaga);  // melhoria: guarda a vaga no navegador para aparecer na lista
        setErro("");
        setSucesso("Vaga publicada com sucesso! Voltando para a página inicial...");
        setVaga(vagaVazia);

        // Mostra a mensagem por um instante e volta para a lista de vagas
        setTimeout(() => navigate("/home"), 1500);
    }

    // Classe de erro no campo que ficou vazio
    const classe = (campo) => "form__input" + (camposVazios.includes(campo) ? " form__input--erro" : "");

    return (
        <>
            <Header />
            <div className="pagina">
                <form className="publicar" onSubmit={handleSubmit} noValidate>
                    <h2>Publicar vaga</h2>
                    <p className="publicar__sub">Preencha os dados da vaga. Todos os campos são obrigatórios.</p>

                    <div className="publicar__grid">
                        <label>
                            Empresa
                            <input className={classe("empresa")} name="empresa" value={vaga.empresa} onChange={alterar} placeholder="Ex.: Tech Solutions" />
                        </label>
                        <label>
                            Cargo
                            <input className={classe("cargo")} name="cargo" value={vaga.cargo} onChange={alterar} placeholder="Ex.: Desenvolvedor Front-end" />
                        </label>
                        <label>
                            Salário
                            <input className={classe("salario")} name="salario" value={vaga.salario} onChange={alterar} placeholder="Ex.: R$ 5.000,00" />
                        </label>

                        {grupos.map((grupo) => (
                            <label key={grupo.campo}>
                                {grupo.titulo}
                                <select className={classe(grupo.campo)} name={grupo.campo} value={vaga[grupo.campo]} onChange={alterar}>
                                    <option value="">Selecione</option>
                                    {grupo.opcoes.map((op) => <option key={op}>{op}</option>)}
                                </select>
                            </label>
                        ))}

                        <label>
                            Modelo
                            <select className={classe("modelo")} name="modelo" value={vaga.modelo} onChange={alterar}>
                                <option value="">Selecione</option>
                                <option>Remoto</option>
                                <option>Híbrido</option>
                                <option>Presencial</option>
                            </select>
                        </label>
                    </div>

                    <label>
                        Descrição
                        <textarea className={classe("descricao")} name="descricao" rows="5" value={vaga.descricao} onChange={alterar} placeholder="Atividades, requisitos e benefícios" />
                    </label>

                    {erro && <p className="msg msg--erro">{erro}</p>}
                    {sucesso && <p className="msg msg--sucesso">{sucesso}</p>}

                    <button className="btn cta" type="submit">Salvar</button>
                </form>
            </div>
            <Footer />
        </>
    );
}

export default PublicarVaga;