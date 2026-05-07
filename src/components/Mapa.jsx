import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

function Mapa() {
  const mapRef = useRef(null);

  useEffect(() => {
    // Se o mapa já foi criado, não recria
    if (mapRef.current) return;

    const map = L.map("map", {
      center: [-5.2, -39.3], // Ceará
      zoom: 7,
    });
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    // Exemplo de marcadores
    L.marker([-3.717, -38.543]).addTo(map).bindPopup("Fortaleza - Cilindro Ativo ✅");
    L.marker([-7.213, -39.315]).addTo(map).bindPopup("Juazeiro do Norte - Alerta ⚠️");

    // Limpa o mapa ao desmontar o componente
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return <div id="map" style={{ width: "100%", height: "400px" }}></div>;
}

export default Mapa;
