import { Link } from "react-router";

function Footer() {
    return (
        <footer>
            <p>OpenBoard 2026 · todos os direitos reservados</p>
            <nav>
                <Link to="/">Entrar</Link>
                <Link to="/publicar">Publicar Vaga</Link>
                <Link to="/home">Vagas</Link>
            </nav>
        </footer>
    );
}

export default Footer;
