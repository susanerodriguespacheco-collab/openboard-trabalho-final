import { useState } from "react";

function News() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (!email.includes("@")) {
            setError("Por favor, insira um email válido.");
            setSuccess("");
            return;
        }
        setError("");
        setSuccess("Obrigado por se inscrever!");
        setEmail("");
    }

    return (
        <form className="news" onSubmit={handleSubmit}>
            <input
                className="form__input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
            />
            <button className="btn" type="submit">Inscrever-se</button>

            {error && <p className="msg msg--erro">{error}</p>}
            {success && <p className="msg msg--sucesso">{success}</p>}
        </form>
    );
}

export default News;
