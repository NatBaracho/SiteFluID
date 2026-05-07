import React, { useState } from "react";

function CadastroCilindro() {
  const [form, setForm] = useState({
    id: "",
    tipo: "",
    capacidade: "",
    status: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Cilindro cadastrado:\nID: ${form.id}\nTipo: ${form.tipo}\nCapacidade: ${form.capacidade}\nStatus: ${form.status}`);
    setForm({ id: "", tipo: "", capacidade: "", status: "" });
  };

  return (
    <div className="cadastro-cilindro-container">
      <h2>Gestão de Cadastro de Cilindros</h2>
      <form onSubmit={handleSubmit} className="cadastro-form">
        <label>
          ID do Cilindro:
          <input
            type="text"
            name="id"
            value={form.id}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Tipo:
          <input
            type="text"
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Capacidade (litros):
          <input
            type="number"
            name="capacidade"
            value={form.capacidade}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Status:
          <select name="status" value={form.status} onChange={handleChange} required>
            <option value="">Selecione...</option>
            <option value="ativo">Ativo</option>
            <option value="em trânsito">Em Trânsito</option>
            <option value="alerta">Alerta</option>
          </select>
        </label>
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}

export default CadastroCilindro;
