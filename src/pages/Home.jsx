import Header from '../components/Header'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import Depoimentos from '../components/Depoimentos'
import Vagas from '../components/Vaga'
import Numeros from '../components/Numeros'
import News from '../components/News'
import { Link } from 'react-router'
import '../App.css'

// ease-in-out: começa devagar, acelera no meio e termina devagar
function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// Rola a página até a lista de vagas em 1,2 segundo
function rolarAteVagas(e) {
  e.preventDefault()
  const destino = document.getElementById('vagas')
  const inicio = window.scrollY
  const fim = destino.getBoundingClientRect().top + window.scrollY - 90 // 90 = altura do header
  const duracao = 1200
  const comeco = performance.now()

  function passo(agora) {
    const t = Math.min((agora - comeco) / duracao, 1) // vai de 0 a 1
    window.scrollTo({ top: inicio + (fim - inicio) * easeInOut(t), behavior: 'instant' })
    if (t < 1) requestAnimationFrame(passo)
  }

  requestAnimationFrame(passo)
}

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
          <a className="btn btn--outline cta" href="#vagas" onClick={rolarAteVagas}>Ver vagas ↓</a>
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
