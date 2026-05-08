import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import Relogio from "../components/Relogio";
import logoFluxID from "../components/assets/Logo_FluxID.png";

// Simulação de base de clientes
const clientes = [
  { id: "12345678900", nome: "Empresa Alpha" },
  { id: "98765432100", nome: "Empresa Beta" },
  { id: "11222333000199", nome: "Empresa Gamma" },
];

function CadastroCilindro() {
  const [form, setForm] = useState({
    clienteId: "",
    empresa: "",
    tipo: "",
    capacidade: "",
    status: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedForm = { ...form, [name]: value };

    // Se digitou CPF/CNPJ, preencher empresa
    if (name === "clienteId") {
      const cliente = clientes.find((c) => c.id === value);
      if (cliente) {
        updatedForm.empresa = cliente.nome;
      }
    }

    // Se digitou nome da empresa, preencher CPF/CNPJ
    if (name === "empresa") {
      const cliente = clientes.find((c) => c.nome.toLowerCase() === value.toLowerCase());
      if (cliente) {
        updatedForm.clienteId = cliente.id;
      }
    }

    setForm(updatedForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Cilindro cadastrado:\nCliente (CPF/CNPJ): ${form.clienteId}\nEmpresa: ${form.empresa}\nTipo: ${form.tipo}\nCapacidade: ${form.capacidade}\nStatus: ${form.status}`
    );
    setForm({ clienteId: "", empresa: "", tipo: "", capacidade: "", status: "" });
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
          <h1>Cadastro de Cilindro</h1>
          <Relogio />
        </header>

        <main className="dashboard-main">
          <div className="form-section">
            <form onSubmit={handleSubmit} className="cadastro-form">
              <label>
                CPF/CNPJ do Cliente:
                <input
                  type="text"
                  name="clienteId"
                  value={form.clienteId}
                  onChange={handleChange}
                  placeholder="Digite o CPF ou CNPJ"
                  required
                />
              </label>
              <label>
                Nome da Empresa:
                <input
                  type="text"
                  name="empresa"
                  value={form.empresa}
                  onChange={handleChange}
                  placeholder="Digite o nome da empresa"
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
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecione...</option>
                  <option value="ativo">Ativo</option>
                  <option value="em trânsito">Em Trânsito</option>
                  <option value="alerta">Alerta</option>
                </select>
              </label>
              <button type="submit" className="btn-save">Cadastrar</button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}

export default CadastroCilindro;
