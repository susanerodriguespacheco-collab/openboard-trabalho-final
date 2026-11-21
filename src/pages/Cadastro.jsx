import { useState } from "react";

export default function Cadastro() {
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Cadastro:", form);
  };

  return (
    <div>
      <h1>Cadastro</h1>
      <form onSubmit={handleSubmit}>
        <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} />
        <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={handleChange} />
        <input name="senha" type="password" placeholder="Senha" value={form.senha} onChange={handleChange} />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}