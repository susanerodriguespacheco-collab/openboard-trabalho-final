import { useState } from "react";
import { Link, useNavigate } from "react-router";

const formVazio = { nome: "", email: "", senha: "", confirmar: "" };

// Função vazia: marca o lugar onde o cadastro seria enviado ao servidor
function cadastrar() {}

function Cadastro() {
    const navigate = useNavigate();
    const [form, setForm] = useState(formVazio);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    function alterar(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function validar() {
        const vazio = Object.keys(form).some((campo) => form[campo].trim() === "");
        if (vazio) return "Preencha todos os campos.";
        if (!form.email.includes("@")) return "Informe um e-mail válido.";
        if (form.senha.length < 6) return "A senha precisa ter pelo menos 6 caracteres.";
        if (form.senha !== form.confirmar) return "As senhas não são iguais.";
        return "";
    }

    function handleSubmit(e) {
        e.preventDefault();

        const mensagem = validar();
        if (mensagem) {
            setErro(mensagem);
            setSucesso("");
            return;
        }

        cadastrar(form);
        setErro("");
        setSucesso("Cadastro realizado! Redirecionando para o login...");
        setForm(formVazio);

        // Volta para o login depois de 2 segundos
        setTimeout(() => navigate("/"), 2000);
    }

    return (
        <div className="login">
            <form className="login__form" onSubmit={handleSubmit} noValidate>
                <h1>OpenBoard</h1>
                <h3>Criar conta</h3>

                <label htmlFor="nome">Nome</label>
                <input id="nome" className="form__input" name="nome" value={form.nome} onChange={alterar} placeholder="Seu nome" />

                <label htmlFor="email">Email</label>
                <input id="email" className="form__input" type="email" name="email" value={form.email} onChange={alterar} placeholder="seu@email.com" />

                <label htmlFor="senha">Senha</label>
                <input id="senha" className="form__input" type="password" name="senha" value={form.senha} onChange={alterar} placeholder="mínimo 6 caracteres" />

                <label htmlFor="confirmar">Confirmar senha</label>
                <input id="confirmar" className="form__input" type="password" name="confirmar" value={form.confirmar} onChange={alterar} placeholder="repita a senha" />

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
