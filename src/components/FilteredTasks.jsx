import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaSignOutAlt, FaStar } from "react-icons/fa";
import "./FilteredTasks.styles.css";
import Sidebar from "./Sidebar";

const FilteredTasks = () => {
  const { status } = useParams();
  const tasks = useSelector((state) => state.tasks[status] || []);
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login"); 
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="filtered-tasks">
      <Sidebar />
      <button onClick={handleLogout} className="logout-icon">
        <FaSignOutAlt />
      </button>
      <h2>{status.charAt(0).toUpperCase() + status.slice(1)} Tasks</h2>
      <div className="task-cards">
        {tasks.length === 0 ? (
          <p>Aucune tâche trouvée</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className={`task-card ${task.important ? "important" : ""}`}>
              <h4>{task.name}</h4>
              <p>Deadline: {task.deadline}</p>
              <p>Priorité: {task.priority}</p>
              <div className="task-important">
                {task.important && <FaStar color="gold" />}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FilteredTasks;
