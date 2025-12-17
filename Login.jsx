import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleLogin = (e) => {
  e.preventDefault();

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (
    storedUser &&
    storedUser.email === email &&
    storedUser.password === password
  ) {
    login(storedUser);        // sets context
    navigate("/app", { replace: true }); // ✅ go to MainLayout
  } else {
    alert("Invalid credentials!");
  }
};



  return (
    <div className="auth-page login-page">
      <form className="auth-form" onSubmit={handleLogin}>
        <h2>Login</h2>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
        <p onClick={() => navigate("/register")} style={{ cursor: "pointer", color: "#1e90ff" }}>Register Here</p>
      </form>
    </div>
  );
}