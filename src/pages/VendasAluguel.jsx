import React, { useState } from "react";

function VendasAluguel() {
  const [form, setForm] = useState({
    cliente: "",
    cilindroId: "",
    tipoOperacao: "",
    valor: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registro salvo:\nCliente: ${form.cliente}\nCilindro: ${form.cilindroId}\nOperação: ${form.tipoOperacao}\nValor: R$ ${form.valor}`);
    setForm({ cliente: "", cilindroId: "", tipoOperacao: "", valor: "" });
  };

  return (
    <div className="vendas-aluguel-container">
      <h2>Gestão de Vendas e Aluguel</h2>
      <form onSubmit={handleSubmit} className="cadastro-form">
        <label>
          Cliente:
          <input
            type="text"
            name="cliente"
            value={form.cliente}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          ID do Cilindro:
          <input
            type="text"
            name="cilindroId"
            value={form.cilindroId}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Tipo de Operação:
          <select
            name="tipoOperacao"
            value={form.tipoOperacao}
            onChange={handleChange}
            required
          >
            <option value="">Selecione...</option>
            <option value="venda">Venda</option>
            <option value="aluguel">Aluguel</option>
          </select>
        </label>
        <label>
          Valor (R$):
          <input
            type="number"
            name="valor"
            value={form.valor}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}

export default VendasAluguel;
