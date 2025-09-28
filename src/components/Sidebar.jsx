import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.styles.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <Link to="/dashboard" className="logo-link">
        <div className="logo">todo<span>List</span></div>
      </Link>
      <ul className="lien">
        <li><Link to="/tasks/todo">À faire</Link></li>
        <li><Link to="/tasks/pending">En cours</Link></li>
        <li><Link to="/tasks/completed">Terminées</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;
