import vagalist from "../data/vaga.js";

// Faixa de números da Home, calculada a partir da lista de vagas
function Numeros() {
    const empresas = new Set(vagalist.map((vaga) => vaga.empresa)).size;
    const remotas = vagalist.filter((vaga) => vaga.modelo === "Remoto").length;
    const estados = new Set(vagalist.map((vaga) => vaga.localizacao)).size;

    const numeros = [
        { id: 1, valor: vagalist.length, texto: "vagas abertas" },
        { id: 2, valor: empresas, texto: "empresas contratando" },
        { id: 3, valor: remotas, texto: "vagas remotas" },
        { id: 4, valor: estados, texto: "estados" },
    ];

    return (
        <div className="numeros">
            {numeros.map((item) => (
                <div className="numeros__item" key={item.id}>
                    <strong>{item.valor}</strong>
                    <span>{item.texto}</span>
                </div>
            ))}
        </div>
    );
}

export default Numeros;
