import React from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import AddTask from "./components/AddTask";
import ShowTask from "./components/ShowTask";
import {Router, Routes, Route } from "react-router-dom";

function App() {
 return (
      <div>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/addTask" element={<AddTask />} />
          <Route path="/showTask" element={<ShowTask />} />
        </Routes>
      </div>
  )
}

export default App


