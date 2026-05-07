import React, { useState, useEffect } from "react";

function Feed() {
  const [eventos, setEventos] = useState([]);

  const eventosSimulados = [
    { titulo: "Atualização GPS", desc: "Cilindros em movimento na BR-116.", icone: "🚚" },
    { titulo: "Cilindro Recebido", desc: "Lacre lido via RFID no estoque.", icone: "📱" },
    { titulo: "QUEDA DE PRESSÃO", desc: "Vazamento detectado em cilindro HE-2020.", icone: "⚠️" },
    { titulo: "VALIDADE VENCIDA", desc: "Cilindro NI-5541 requer reteste imediato.", icone: "⏳" },
  ];

  useEffect(() => {
    const intervalo = setInterval(() => {
      const evento = eventosSimulados[Math.floor(Math.random() * eventosSimulados.length)];
      setEventos((prev) => [evento, ...prev.slice(0, 7)]);
    }, 5000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div id="feed-container">
      {eventos.map((e, i) => (
        <div key={i} className="feed-item">
          <span>{e.icone}</span>
          <div>
            <p className="titulo">{e.titulo}</p>
            <p className="desc">{e.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Feed;
