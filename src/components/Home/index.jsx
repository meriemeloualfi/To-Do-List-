import React from "react";
import "./Home.styles.css";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (isLoggedIn) {
      navigate("/dashboard");
    } else {
      navigate("/login"); 
    }
  };

  return (
    <div className="home-page">
      <Navbar />
      <div className="home-page-content">
        <div className="wel-text">
          <h1 className="wel-heading">
            Easily Manage Your
            <span> Daily Tasks</span>
          </h1>
          <div className="wel-quote">
            "You are never too old to set another goal or to dream a new dream."
          </div>
          <div className="responsive-img"></div>
          <button className="sign-up-btn" onClick={handleGetStarted}>Get Started</button>
        </div>
        <div className="wel-page-img"></div>
      </div>
    </div>
  );
};

export default Home;
