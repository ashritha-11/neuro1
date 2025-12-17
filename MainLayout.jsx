import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Outlet } from "react-router-dom";

export default function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState("light"); // "light" or "dark"
  const [active, setActive] = useState("dashboard");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleNavClick = (path) => {
    setActive(path);
    navigate(`/app/${path}`);
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="app-layout">
      <div className="sidebar">
        <h2>{user?.name || "User"}</h2>

        <nav>
          <a
            className={active === "dashboard" ? "active" : ""}
            onClick={() => handleNavClick("dashboard")}
          >
            Dashboard
          </a>
          <a
            className={active === "profile" ? "active" : ""}
            onClick={() => handleNavClick("profile")}
          >
            Profile
          </a>
          <a
            className={active === "charts" ? "active" : ""}
            onClick={() => handleNavClick("charts")}
          >
            Charts
          </a>
          <a
            className={active === "vehicles" ? "active" : ""}
            onClick={() => handleNavClick("vehicles")}
          >
            Vehicles
          </a>
        </nav>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="logout-btn"
          style={{ marginTop: "20px" }}
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>

        <button onClick={handleLogout} className="logout-btn" style={{ marginTop: "10px" }}>
          Logout
        </button>
      </div>

      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
}
