import { Link, useNavigate } from "react-router";

function Header() {
    const navigate = useNavigate();
    // Se tem usuário salvo no navegador, a pessoa já fez login
    const logado = localStorage.getItem("usuarioLogado") !== null;

    function sair(e) {
        e.preventDefault();
        localStorage.removeItem("usuarioLogado");
        navigate("/");
    }

    return (
        <header>
            <Link to="/home" className="logo"><h1><span className="logo__marca">O</span>OpenBoard</h1></Link>
            <div className="header_actions">
                {logado ? (
                    <a href="/" onClick={sair}>Sair</a>
                ) : (
                    <Link to="/">Entrar</Link>
                )}
                <Link to="/publicar" className="btn btn--full">Publicar Vaga - $299</Link>
            </div>
        </header>
    );
}

export default Header;
