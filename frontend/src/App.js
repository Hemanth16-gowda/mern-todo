import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Auth from "./components/Auth";
import TaskList from "./components/TaskList"; // 🔥 We'll build this soon

function App() {
  const [user, setUser] = useState(null);

  // Restore login state from localStorage when page reloads
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData)); // ✅ Save user for reloads
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        {/* Public route for login/register */}
        <Route path="/auth" element={<Auth onAuthSuccess={handleAuthSuccess} />} />

        {/* Protected route for tasks */}
        <Route
          path="/tasks"
          element={
            user ? (
              <div style={{ textAlign: "center", marginTop: "2rem" }}>
                <h1>Welcome, {user.username} 🎉</h1>
                <p>Email: {user.email}</p>
                <button onClick={handleLogout}>Logout</button>
                <TaskList /> {/* 🔥 Task management goes here */}
              </div>
            ) : (
              <Navigate to="/auth" />
            )
          }
        />

        {/* Default route */}
        <Route
          path="/"
          element={user ? <Navigate to="/tasks" /> : <Navigate to="/auth" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
