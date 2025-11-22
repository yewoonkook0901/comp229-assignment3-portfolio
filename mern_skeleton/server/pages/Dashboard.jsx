// server/pages/Dashboard.jsx
import React from "react";

function Dashboard() {
  const username = localStorage.getItem("userName") || "User";

  return (
    <div className="page-center">
      <div className="card">
        <h2>Dashboard</h2>
        <p>Welcome, <strong>{username}</strong> 👋</p>
        <p>You have successfully logged in.</p>
      </div>
    </div>
  );
}

export default Dashboard;
