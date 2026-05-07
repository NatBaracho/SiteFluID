import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Almoxarifado from "./pages/Almoxarifado";
import CadastroCliente from "./pages/CadastroCliente";
import CadastroCilindro from "./pages/CadastroCilindro";
import VendasAluguel from "./pages/VendasAluguel";
import Relatorios from "./pages/Relatorios";
import "./style.css";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/almoxarifado" element={<Almoxarifado />} />
        <Route path="/cadastro-cliente" element={<CadastroCliente />} />
        <Route path="/cadastro-cilindro" element={<CadastroCilindro />} />
        <Route path="/vendas-aluguel" element={<VendasAluguel />} />
        <Route path="/relatorios" element={<Relatorios />} />
      </Routes>
    </Router>
  );
}

export default App;
