import { useState } from "react";
import { Link, useNavigate } from "react-router";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        // Guarda que o usuário entrou (o Header usa isso para esconder o "Entrar")
        localStorage.setItem("usuarioLogado", email);
        navigate("/home");
    }

    return (
        <div className="login">
            <form className="login__form" onSubmit={handleSubmit}>
                <h1>OpenBoard</h1>
                <h3>Entrar</h3>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    className="form__input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                />
                <label htmlFor="password">Senha</label>
                <input
                    id="password"
                    className="form__input"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="senha"
                />
                <button className="btn" type="submit">Entrar</button>

                <p className="login__troca">
                    Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;
