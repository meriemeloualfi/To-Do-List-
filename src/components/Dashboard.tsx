import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addTask, deleteTask, editTask, moveTask, loadTasks, toggleImportance } from "../redux/tasksSlice";
import { FaTrashAlt, FaPen, FaSignOutAlt, FaStar } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import Sidebar from "./Sidebar";
import "react-toastify/dist/ReactToastify.css";
import "./Dashboard.styles.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      dispatch(loadTasks(JSON.parse(savedTasks)));
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const [newTask, setNewTask] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Haute");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editedTask, setEditedTask] = useState(null);

  const handleAddTask = () => {
    if (newTask && deadline) {
      const today = new Date().toISOString().split("T")[0];
      if (deadline < today) {
        toast.error("La date limite ne peut pas être dans le passé!");
        return;
      }
      const newTaskObj = {
        id: Date.now().toString(),
        name: newTask,
        deadline,
        priority,
        important: false,
      };
      dispatch(addTask(newTaskObj));
      setNewTask("");
      setDeadline("");
      setPriority("Haute");
      toast.success("Tâche ajoutée avec succès!");
    } else {
      toast.error("Veuillez remplir tous les champs!");
    }
  };

  const handleDeleteTask = (taskId, column) => {
    dispatch(deleteTask({ taskId, column }));
    toast.success("Tâche supprimée!");
  };

  const handleEditTask = (task, column) => {
    setEditedTask({ ...task, column });
    setIsModalOpen(true);
  };

  const handleSaveEditedTask = () => {
    dispatch(editTask({ id: editedTask.id, column: editedTask.column, updatedTask: editedTask }));
    setIsModalOpen(false);
    setEditedTask(null);
    toast.success("Tâche mise à jour!");
  };

  const handleToggleImportant = (taskId, column) => {
    dispatch(toggleImportance({ id: taskId, column })); 
  };

  const handleMoveTask = (task, fromColumn, toColumn) => {
    dispatch(moveTask({ task, fromColumn, toColumn }));
  };

  
  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData("taskId", taskId);
  };

  const handleDrop = (e, toColumn) => {
    const taskId = e.dataTransfer.getData("taskId");
    const task = Object.values(tasks).flat().find((t) => t.id === taskId);
    if (task) {
      const fromColumn = Object.keys(tasks).find((col) => tasks[col].some((t) => t.id === taskId));
      if (fromColumn) {
        handleMoveTask(task, fromColumn, toColumn);
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };
  return (
    <div className="dashboard">
      <Sidebar />
      <button onClick={handleLogout} className="logout-icon">
        <FaSignOutAlt />
      </button>
      <h2>Tableau de bord</h2>
      <div className="task-form">
        <input type="text" value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="Nouvelle tâche" />
        <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        <h4>Priorité</h4>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="haute">Haute</option>
          <option value="moyenne">Moyenne</option>
          <option value="basse">Basse</option>
        </select>
        <button onClick={handleAddTask}>Ajouter la tâche</button>
      </div>
      <div className="task-columns">
        {["todo", "pending", "completed"].map((col) => (
          <div key={col} className="task-column" onDrop={(e) => handleDrop(e, col)} onDragOver={handleDragOver}>
            <h3>{col.charAt(0).toUpperCase() + col.slice(1)}</h3>
            {tasks[col].length === 0 ? <p>Aucune tâche à afficher</p> : (
              <div className="task-list">
                {tasks[col].map((task) => (
                  <div key={task.id} className={`task-card ${task.important ? "important-task" : ""}`} draggable onDragStart={(e) => handleDragStart(e, task.id)}>
                    <p>{task.name}</p>
                    <small>Deadline: {task.deadline}</small>
                    <p>Priorité: {task.priority}</p>
                    <div className="task-actions">
                    <button onClick={() => handleEditTask(task, col)} className="edit-button"><FaPen /></button>
                    <button onClick={() => handleToggleImportant(task.id, col)} className={`important-button ${task.important ? "important" : ""}`}>
                        <FaStar />
                      </button>
                      <button onClick={() => handleDeleteTask(task.id, col)} className="delete-button"><FaTrashAlt /></button>
                
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h4>Éditer la tâche</h4>
            <input
              type="text"
              value={editedTask?.name || ""}
              onChange={(e) => setEditedTask({ ...editedTask, name: e.target.value })}
              placeholder="Nom de la tâche"
            />
            <input
              type="date"
              value={editedTask?.deadline || ""}
              onChange={(e) => setEditedTask({ ...editedTask, deadline: e.target.value })}
            />
            <div className="priority-select-container">
              <h5>Priorité</h5>
              <select
                value={editedTask?.priority || ""}
                onChange={(e) => setEditedTask({ ...editedTask, priority: e.target.value })}
              >
                <option value="haute">Haute</option>
                <option value="moyenne">Moyenne</option>
                <option value="basse">Basse</option>
              </select>
            </div>
            <div className="modal-buttons">
              <button onClick={handleSaveEditedTask}>Sauvegarder</button>
              <button className="cancel" onClick={() => setIsModalOpen(false)}>Annuler</button>
            </div>
          </div>
        </div>
      )}
      <ToastContainer />
    </div>
  );
};

export default Dashboard;
