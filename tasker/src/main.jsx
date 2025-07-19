import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Dashboard from "./pages/Dashboard";
import Completed from "./pages/Completed";
import Calender from "./pages/Calender";
import Help from "./pages/Help";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import './index.css'

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
  <Header />
  <div className="layout">
    <Sidebar />
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/completed" element={<Completed />} />
        <Route path="/calender" element={<Calender />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </main>
  </div>
</BrowserRouter>

);
