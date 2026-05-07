import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logoFluxID from "../components/assets/Logo_FluxID.png";

function Login() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // evita reload da página
    if (usuario === "adm" && senha === "123456") {
      navigate("/dashboard");
    } else {
      alert("Usuário ou senha inválidos!");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="logo">
          <img src={logoFluxID} alt="FluxID Logo" />
        </div>
        <h2>Acesso ao Sistema</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Usuário"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          <button type="submit">Entrar</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
