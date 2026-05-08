import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import Relogio from "../components/Relogio";
import logoFluxID from "../components/assets/Logo_FluxID.png";

function Almoxarifado() {
  const [cilindros, setCilindros] = useState([
    { id: "OX-4491", tipo: "Oxigênio", capacidade: 50, quantidade: 10, status: "Em Trânsito", localizacao: "BR-116", cliente: "Fortaleza", entrada: "2026-05-01", saida: "", tipoNegocio: "Aluguel" },
    { id: "HE-2020", tipo: "Hélio", capacidade: 20, quantidade: 5, status: "Crítico", localizacao: "Estoque", cliente: "Juazeiro do Norte", entrada: "2026-05-03", saida: "", tipoNegocio: "Venda" },
  ]);

  const [form, setForm] = useState({
    id: "",
    tipo: "",
    capacidade: "",
    quantidade: "",
    status: "",
    localizacao: "",
    cliente: "",
    entrada: "",
    saida: "",
    tipoNegocio: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Evita duplicidade de código de casco
    const existe = cilindros.find((c) => c.id === form.id);
    if (existe) {
      alert("Já existe um cilindro com este código de casco!");
      return;
    }

    setCilindros([...cilindros, form]);
    setForm({ id: "", tipo: "", capacidade: "", quantidade: "", status: "", localizacao: "", cliente: "", entrada: "", saida: "", tipoNegocio: "" });
  };

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar corporativa */}
      <aside className="sidebar">
        <div className="logo">
          <img src={logoFluxID} alt="FluxID Logo" />
        </div>
        <nav>
          <ul>
            <li><NavLink to="/dashboard" activeClassName="active">Dashboard</NavLink></li>
            <li><NavLink to="/cadastro-cliente" activeClassName="active">Cadastro de Cliente</NavLink></li>
            <li><NavLink to="/cadastro-cilindro" activeClassName="active">Cadastro de Cilindro</NavLink></li>
            <li><NavLink to="/almoxarifado" activeClassName="active">Almoxarifado</NavLink></li>
            <li><NavLink to="/relatorios" activeClassName="active">Relatórios</NavLink></li>
            <li><NavLink to="/vendas" activeClassName="active">Vendas/Aluguel</NavLink></li>
          </ul>
        </nav>
      </aside>

      {/* Conteúdo principal */}
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1>Gestão de Almoxarifado</h1>
          <Relogio />
        </header>

        <main className="dashboard-main">
          {/* Formulário de cadastro */}
          <div className="form-section">
            <form onSubmit={handleSubmit} className="cadastro-form">
              <label>Código do Cilindro (casco):</label>
              <input type="text" name="id" value={form.id} onChange={handleChange} required />

              <label>Tipo:</label>
              <input type="text" name="tipo" value={form.tipo} onChange={handleChange} required />

              <label>Capacidade (litros):</label>
              <input type="number" name="capacidade" value={form.capacidade} onChange={handleChange} required />

              <label>Quantidade:</label>
              <input type="number" name="quantidade" value={form.quantidade} onChange={handleChange} required />

              <label>Status:</label>
              <select name="status" value={form.status} onChange={handleChange} required>
                <option value="">Selecione...</option>
                <option value="ativo">Ativo</option>
                <option value="em trânsito">Em Trânsito</option>
                <option value="alerta">Alerta</option>
              </select>

              <label>Localização:</label>
              <input type="text" name="localizacao" value={form.localizacao} onChange={handleChange} />

              <label>Cliente (opcional):</label>
              <input type="text" name="cliente" value={form.cliente} onChange={handleChange} />

              <label>Data de Entrada:</label>
              <input type="date" name="entrada" value={form.entrada} onChange={handleChange} />

              <label>Data de Saída:</label>
              <input type="date" name="saida" value={form.saida} onChange={handleChange} />

              <label>Tipo de Negócio:</label>
              <select name="tipoNegocio" value={form.tipoNegocio} onChange={handleChange} required>
                <option value="">Selecione...</option>
                <option value="Aluguel">Aluguel</option>
                <option value="Venda">Venda</option>
              </select>

              <button type="submit" className="btn-save">Cadastrar Cilindro</button>
            </form>
          </div>

          {/* Tabela dinâmica */}
          <table className="almoxarifado-table">
            <thead>
              <tr>
                <th>Código do Cilindro</th>
                <th>Tipo</th>
                <th>Capacidade</th>
                <th>Quantidade</th>
                <th>Status</th>
                <th>Localização</th>
                <th>Cliente</th>
                <th>Entrada</th>
                <th>Saída</th>
                <th>Negócio</th>
              </tr>
            </thead>
            <tbody>
              {cilindros.map((c, index) => (
                <tr key={index}>
                  <td>{c.id}</td>
                  <td>{c.tipo}</td>
                  <td>{c.capacidade}</td>
                  <td>{c.quantidade}</td>
                  <td>{c.status}</td>
                  <td>{c.localizacao}</td>
                  <td>{c.cliente || "—"}</td>
                  <td>{c.entrada}</td>
                  <td>{c.saida}</td>
                  <td>{c.tipoNegocio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>
    </div>
  );
}

export default Almoxarifado;
