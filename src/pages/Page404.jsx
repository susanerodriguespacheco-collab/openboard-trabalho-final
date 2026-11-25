import { Link } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'

function Page404() {
  return (
    <>
      <Header />
      <div className="pagina">
        <div className="vazio">
          <p className="vazio__titulo">404</p>
          <p>A página não foi encontrada</p>
          <Link className="btn" to="/home">Voltar para as vagas</Link>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Page404;
