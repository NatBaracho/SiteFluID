import React from "react";

function Almoxarifado() {
  return (
    <div className="almoxarifado-container">
      <h2>Gestão de Almoxarifado</h2>
      
      {/* Exemplo de tabela inicial */}
      <table className="almoxarifado-table">
        <thead>
          <tr>
            <th>ID Cilindro</th>
            <th>Cliente</th>
            <th>Status</th>
            <th>Localização</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>OX-4491</td>
            <td>Fortaleza</td>
            <td>Em Trânsito</td>
            <td>BR-116</td>
          </tr>
          <tr>
            <td>HE-2020</td>
            <td>Juazeiro do Norte</td>
            <td>Crítico</td>
            <td>Estoque</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Almoxarifado;
