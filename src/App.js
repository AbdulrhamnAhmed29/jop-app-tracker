// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./Pages/Dashboard";
import AddJob from "./Pages/AddJob";
import JobDetails from "./Pages/JobDetails";
import NotFound from "./Pages/NotFound";

import Navbar from "./component/Navbar";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">

        <Navbar />

        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddJob />} />
            <Route path="/edit/:id" element={<AddJob />} />

            <Route path="/job/:id" element={<JobDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
