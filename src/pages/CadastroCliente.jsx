import React, { useState } from "react";
import Relogio from "../components/Relogio";
import { NavLink } from "react-router-dom";
import logoFluxID from "../components/assets/Logo_FluxID.png";

function CadastroCliente() {
  const [formData, setFormData] = useState({
    cpfCnpj: "",   // <-- novo campo unificado
    fidelidade: "",
    email: "",
    enviarEmail: "SIM",
    nascimento: "",
    sexo: "",
    bloqueavel: "SIM",
    nome: "",
    sobrenome: "",
    cep: "",
    endereco: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    uf: "",
    telefoneResidencial: "",
    telefoneCelular: "",
    telefoneComercial: "",
    rg: "",
    estadoCivil: "",
    dependentes: "",
    nacionalidade: "",
    escolaridade: "",
    profissao: "",
    renda: "",
    cargo: "",
    especialidade: "",
    segmento: "",
    comunicacoes: "SIM",
    informacoes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Cliente ${formData.nome} cadastrado com sucesso!`);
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
          <h1>Cadastro de Cliente</h1>
          <Relogio />
        </header>

        <main className="dashboard-main">
          <form onSubmit={handleSubmit}>
            {/* Dados Básicos */}
            <fieldset className="grid-section grid-basic">
              <legend>Dados Básicos</legend>
              <div className="input-block item-nome">
                <label>Nome</label>
                <input name="nome" value={formData.nome} onChange={handleChange} />
              </div>
              <div className="input-block item-sobrenome">
                <label>Sobrenome</label>
                <input name="sobrenome" value={formData.sobrenome} onChange={handleChange} />
              </div>
              <div className="input-block item-email">
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} />
              </div>
              <div className="input-block">
                <label>CPF / CNPJ</label>
                <input name="cpfCnpj" value={formData.cpfCnpj} onChange={handleChange} />
              </div>
              <div className="input-block">
                <label>Data de Nascimento</label>
                <input type="date" name="nascimento" value={formData.nascimento} onChange={handleChange} />
              </div>
              <div className="input-block">
                <label>Sexo</label>
                <select name="sexo" value={formData.sexo} onChange={handleChange}>
                  <option value="">Selecione</option>
                  <option value="M">Masculino</option>
                  <option value="F">Feminino</option>

                </select>
              </div>
            </fieldset>

            {/* Endereço */}
            <fieldset className="grid-section grid-address">
              <legend>Endereço</legend>
              <div className="input-block">
                <label>CEP</label>
                <input name="cep" value={formData.cep} onChange={handleChange} />
              </div>
              <div className="input-block item-full">
                <label>Endereço</label>
                <input name="endereco" value={formData.endereco} onChange={handleChange} />
              </div>
              <div className="input-block">
                <label>Número</label>
                <input name="numero" value={formData.numero} onChange={handleChange} />
              </div>
              <div className="input-block">
                <label>Complemento</label>
                <input name="complemento" value={formData.complemento} onChange={handleChange} />
              </div>
              <div className="input-block">
                <label>Bairro</label>
                <input name="bairro" value={formData.bairro} onChange={handleChange} />
              </div>
              <div className="input-block">
                <label>Cidade</label>
                <input name="cidade" value={formData.cidade} onChange={handleChange} />
              </div>
              <div className="input-block">
                <label>UF</label>
                <input name="uf" value={formData.uf} onChange={handleChange} />
              </div>
            </fieldset>

            {/* Dados Adicionais */}
            <fieldset className="grid-section grid-additional">
              <legend>Dados Adicionais</legend>
              <div className="input-block">
                <label>RG</label>
                <input name="rg" value={formData.rg} onChange={handleChange} />
              </div>
              <div className="input-block">
                <label>Estado Civil</label>
                <select name="estadoCivil" value={formData.estadoCivil} onChange={handleChange}>
                  <option value="">Selecione</option>
                  <option value="solteiro">Solteiro</option>
                  <option value="casado">Casado</option>
                  <option value="divorciado">Divorciado</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div className="input-block">
                <label>Profissão</label>
                <input name="profissao" value={formData.profissao} onChange={handleChange} />
              </div>
              <div className="input-block">
                <label>Renda</label>
                <input name="renda" value={formData.renda} onChange={handleChange} />
              </div>
              <div className="input-block item-full">
                <label>Observações</label>
                <textarea name="informacoes" value={formData.informacoes} onChange={handleChange}></textarea>
              </div>
            </fieldset>

            <button type="submit" className="btn-save">Salvar Cliente</button>
          </form>
        </main>
      </div>
    </div>
  );
}

export default CadastroCliente;
