// server/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles.css";

import Navbar from "./components/Navbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Signin from "./pages/Signin.jsx";
import Signup from "./pages/Signup.jsx";
import Contact from "./pages/Contact.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import EducationList from "./pages/EducationList.jsx";
import AddEducation from "./pages/AddEducation.jsx";
import ProjectList from "./pages/ProjectList.jsx";
import AddProject from "./pages/AddProject.jsx";

function App() {
  return (
    <div className="app-root">
      <BrowserRouter>
        <Navbar />
        <main className="app-main">
          <Routes>
            {/* 首頁就是登入頁 */}
            <Route path="/" element={<Signin />} />

            {/* 公開頁面 */}
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/contact" element={<Contact />} />

            {/* 需要登入的頁面 */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/education"
              element={
                <ProtectedRoute>
                  <EducationList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/education/add"
              element={
                <ProtectedRoute>
                  <AddEducation />
                </ProtectedRoute>
              }
            />

            <Route
              path="/projects"
              element={
                <ProtectedRoute>
                  <ProjectList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/add"
              element={
                <ProtectedRoute>
                  <AddProject />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
