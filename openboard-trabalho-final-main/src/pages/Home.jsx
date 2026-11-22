import Header from '../components/Header'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import Depoimentos from '../components/Depoimentos'
import Vagas from '../components/Vaga'
import Numeros from '../components/Numeros'
import News from '../components/News'
import { Link } from 'react-router'
import '../App.css'

function Home() {
  return (
    <>
      <Header />

      <Hero
        variante="principal"
        title="As melhores vagas em startups de tecnologia"
        subtitle="Encontre oportunidades reais em empresas curadas. Sem cadastro, sem barreiras."
      >
        <div className="hero__acoes">
          <Link className="btn cta" to="/publicar">Publicar Vaga - $299</Link>
          <a className="btn btn--outline cta" href="#vagas">Ver vagas ↓</a>
        </div>
        <Numeros />
      </Hero>

      <div className="conteudo" id="vagas">
        <Vagas />
      </div>

      <Hero
        variante="destaque"
        title="Vagas novas, toda quinta-feira"
        subtitle="Um resumo curto das melhores vagas direto no seu inbox."
      >
        <News />
      </Hero>

      <Hero
        title="Quem já usa o OpenBoard"
        subtitle="Depoimentos de recrutadores e candidatos que já fecharam vaga por aqui."
      >
        <Depoimentos />
      </Hero>

      <Footer />
    </>
  )
}

export default Home
