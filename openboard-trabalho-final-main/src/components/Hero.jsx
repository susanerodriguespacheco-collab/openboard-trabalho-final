// variante: "principal" (topo da Home), "destaque" (faixa colorida) ou nenhuma
function Hero({ title, subtitle, variante, children }) {
    return (
        <section className={variante ? `hero hero--${variante}` : "hero"}>
            <h2>{title}</h2>
            <p>{subtitle}</p>
            {children}
        </section>
    );
}

export default Hero;