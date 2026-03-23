import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import BrowsePets from "./pages/BrowsePets";
import PetProfile from "./pages/PetProfile";
import AdoptionForm from "./pages/AdoptionForm";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/browse" element={<BrowsePets />} />

        {/* ✅ FIXED ROUTES */}
        <Route path="/adopt" element={<AdoptionForm />} />
        <Route path="/adopt/:id" element={<AdoptionForm />} />

        <Route path="/pet/:id" element={<PetProfile />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Dashboards */}
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        {/* Catch All */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;