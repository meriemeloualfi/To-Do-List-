import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import './Error404.styles.css';

const Error404 = () => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate("/");
  };

  return (
    <div className="error-page">
      <h1>404 - Page non trouvée</h1>
      <p>Désolé, la page que vous recherchez n'existe pas.</p>
      <button onClick={goBack} className="go-back-btn">
        <FaArrowLeft /> Retour à l'accueil
      </button>
    </div>
  );
};

export default Error404;
