import { corDaEmpresa } from "../utils/estilo.js";

const depoimentos = [
    { id: 1, texto: "Encontrei minha vaga atual num sábado. Aplicação em dois cliques.", nome: "Lucas Vergara", cargo: "Software Engineer - SATC" },
    { id: 2, texto: "Publicamos a vaga de manhã e à tarde já tínhamos bons candidatos.", nome: "Marina Souza", cargo: "Recrutadora - Tech Solutions" },
    { id: 3, texto: "Os filtros me ajudaram a achar estágio perto de casa.", nome: "João Pereira", cargo: "Estagiário - Nuvem Labs" },
];

function Depoimentos() {
    return (
        <div className="depoimentos">
            {depoimentos.map((d) => (
                <div className="depoimento" key={d.id}>
                    <span className="depoimento__aspas">“</span>
                    <p>{d.texto}</p>
                    <div className="depoimento__autor">
                        <div className="depoimento__foto" style={{ backgroundColor: corDaEmpresa(d.nome) }}>
                            {d.nome.charAt(0)}
                        </div>
                        <div>
                            <strong>{d.nome}</strong>
                            <span>{d.cargo}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Depoimentos;
