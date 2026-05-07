import React from "react";

function Modal({ titulo, conteudo, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{titulo}</h2>
        <p>{conteudo}</p>
        <button onClick={onClose}>Fechar</button>
      </div>
    </div>
  );
}

export default Modal;
