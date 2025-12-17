// src/js/auth.js
export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/auth";

// Toast function
export function showToast(message, type) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.style.position = "fixed";
    toast.style.top = "20px";
    toast.style.right = "20px";
    toast.style.padding = "10px 20px";
    toast.style.borderRadius = "8px";
    toast.style.color = "#fff";
    toast.style.zIndex = "9999";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.background = type === "success" ? "green" : "red";
  toast.style.display = "block";
  setTimeout(() => { toast.style.display = "none"; }, 3000);
}

// Login function
export async function login(email, password, navigate) {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim().toLowerCase(), password: password.trim() })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    showToast("Login successful!", "success");

    const redirect = {
      Admin: "/dashboard/admin",
      "Fleet Manager": "/dashboard/fleet",
      Driver: "/dashboard/driver",
      Customer: "/dashboard/customer",
    };
    navigate(redirect[data.role]);
  } catch (err) {
    showToast(err.message, "error");
  }
}

// Register function
export async function register(formData, navigate) {
  try {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        email: formData.email.trim().toLowerCase(),
        password: formData.password.trim()
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed");

    showToast("Registration successful!", "success");
    setTimeout(() => navigate("/"), 1000);
  } catch (err) {
    showToast(err.message, "error");
  }
}
