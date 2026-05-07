import React from "react";
import Relogio from "../components/Relogio";
import Mapa from "../components/Mapa";
import Feed from "../components/Feed";
import { Link, NavLink } from "react-router-dom"; // NavLink para destacar página ativa
import logoFluxID from "../components/assets/Logo_FluxID.png";


function Dashboard() {
  return (
    <div className="dashboard-wrapper">
      {/* Sidebar corporativa */}
      <aside className="sidebar">
        <div className="logo">
          <img src={logoFluxID} alt="FluxID Logo" />
        </div>
        <nav>
          <ul>
            <li>
              <NavLink to="/cadastro-cliente" activeClassName="active">
                Cadastro de Cliente
              </NavLink>
            </li>
            <li>
              <NavLink to="/cadastro-cilindro" activeClassName="active">
                Cadastro de Cilindro
              </NavLink>
            </li>
            <li>
              <NavLink to="/almoxarifado" activeClassName="active">
                Almoxarifado
              </NavLink>
            </li>
            <li>
              <NavLink to="/relatorios" activeClassName="active">
                Relatórios
              </NavLink>
            </li>
            <li>
              <NavLink to="/vendas" activeClassName="active">
                Vendas/Aluguel
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Conteúdo principal */}
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1>Dashboard FluxID</h1>
          <Relogio />
        </header>

        <main className="dashboard-main">
          <div className="map-section">
            <Mapa />
          </div>
          <div className="feed-section">
            <h3>Últimas Atualizações</h3>
            <Feed />
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
