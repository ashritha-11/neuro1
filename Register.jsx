import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/global.css";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", password: "", dob: "", phone: "", address: "", gender: "", role: "",
    license: "", aadhaar: "", company: "", adminId: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

const handleSubmit = (e) => {
  e.preventDefault();

  localStorage.setItem("user", JSON.stringify(form));

  alert("Registration successful! Please login.");
  navigate("/login");   // ✅ back to login
};


  return (
    <div className="auth-page register-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Register</h2>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <input type="date" name="dob" value={form.dob} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <input name="address" placeholder="Address" value={form.address} onChange={handleChange} />
        <select name="gender" value={form.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option>Male</option><option>Female</option><option>Other</option>
        </select>
        <select name="role" value={form.role} onChange={handleChange} required>
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="driver">Driver</option>
          <option value="fleetmanager">Fleet Manager</option>
          <option value="customer">Customer</option>
        </select>

        {form.role === "driver" && <input name="license" placeholder="License Number" value={form.license} onChange={handleChange} />}
        {form.role === "customer" && <input name="aadhaar" placeholder="Aadhaar Number" value={form.aadhaar} onChange={handleChange} />}
        {form.role === "fleetmanager" && <input name="company" placeholder="Company/Employee ID" value={form.company} onChange={handleChange} />}
        {form.role === "admin" && <input name="adminId" placeholder="Admin ID" value={form.adminId} onChange={handleChange} />}

        <button type="submit">Register</button>
      </form>
    </div>
  );
}