import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import React from "react";
import Login from "./components/Login/login";
import Dashboard from "./components/Dashboard.tsx";
import Error404 from "./components/Error404.jsx";
import FilteredTasks from "./components/FilteredTasks";

function App() {
  return (
   
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Error404 />} />
        <Route path="/tasks/:status" element={<FilteredTasks />} />
      </Routes>
    </Router>
   
  );
}

export default App;
