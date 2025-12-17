// src/components/Sidebar.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <div className="sidebar">
      <h2>My App</h2>
      <div className="sidebar-user">
        <div className="avatar">{user?.name?.charAt(0)}</div>
        <span>{user?.name}</span>
      </div>
      <nav>
        <a href="/main">Dashboard</a>
        <a href="/charts">Charts</a>
        <a href="/profile">Profile</a>
      </nav>
      <button className="logout-btn" onClick={logout}>Logout</button>
    </div>
  );
}