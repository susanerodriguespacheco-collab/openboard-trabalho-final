import { useState } from "react";
import { Link, useNavigate } from "react-router";

const cadastroVazio = { nome: "", email: "", senha: "", confirmar: "" };

// Função vazia: marca o lugar onde o envio ao servidor aconteceria
function cadastrar() {}

function Cadastro() {
    const navigate = useNavigate();
    const [dados, setDados] = useState(cadastroVazio);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    function alterar(e) {
        setDados({ ...dados, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();

        // Validações, uma de cada vez
        let mensagem = "";
        if (Object.values(dados).some((valor) => valor.trim() === "")) {
            mensagem = "Preencha todos os campos.";
        } else if (!dados.email.includes("@")) {
            mensagem = "Digite um e-mail válido.";
        } else if (dados.senha.length < 6) {
            mensagem = "A senha precisa ter pelo menos 6 caracteres.";
        } else if (dados.senha !== dados.confirmar) {
            mensagem = "As senhas não são iguais.";
        }

        if (mensagem) {
            setErro(mensagem);
            setSucesso("");
            return;
        }

        cadastrar(dados);
        setErro("");
        setSucesso("Cadastro feito! Levando você para o login…");
        setDados(cadastroVazio);
        setTimeout(() => navigate("/"), 1500);
    }

    return (
        <div className="login">
            <form className="login__form" onSubmit={handleSubmit} noValidate>
                <h1>OpenBoard</h1>
                <h3>Criar conta</h3>

                <label htmlFor="nome">Nome</label>
                <input id="nome" name="nome" className="form__input" value={dados.nome} onChange={alterar} placeholder="Seu nome" />

                <label htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" className="form__input" value={dados.email} onChange={alterar} placeholder="seu@email.com" />

                <label htmlFor="senha">Senha</label>
                <input id="senha" name="senha" type="password" className="form__input" value={dados.senha} onChange={alterar} placeholder="Mínimo 6 caracteres" />

                <label htmlFor="confirmar">Confirmar senha</label>
                <input id="confirmar" name="confirmar" type="password" className="form__input" value={dados.confirmar} onChange={alterar} placeholder="Repita a senha" />

                {erro && <p className="msg msg--erro">{erro}</p>}
                {sucesso && <p className="msg msg--sucesso">{sucesso}</p>}

                <button className="btn" type="submit">Cadastrar</button>

                <p className="login__troca">
                    Já tem conta? <Link to="/">Entrar</Link>
                </p>
            </form>
        </div>
    );
}

export default Cadastro;