import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null; // Hide navbar if not logged in

  // Default profile icon URL
  const defaultProfileIcon = "https://www.w3schools.com/howto/img_avatar.png";

  return (
    <div className="navbar">
      <div className="logo">NeuroFleetX</div>
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <Link to={`/dashboard/${user.role}`} style={{ color: "white" }}>Dashboard</Link>
        <Link to={`/dashboard/${user.role}`} style={{ color: "white" }}>Charts</Link>
        <Link to="/profile" style={{ color: "white" }}>Profile</Link>

        <img
          src={defaultProfileIcon}
          alt="Profile"
          className="profile-icon"
          onClick={() => navigate("/profile")}
        />
        <button
          onClick={handleLogout}
          style={{ marginLeft: "10px", padding: "5px 10px", borderRadius: "5px" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}