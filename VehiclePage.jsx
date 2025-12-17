import React, { useEffect, useState } from "react";



const getRandom = (min, max) => Math.random() * (max - min) + min;

// Initial vehicles (can be empty)
const initialVehicles = [
  {
    id: 1,
    name: "Vehicle 1",
    status: "Idle",
    battery: 100,
    fuel: 100,
    speed: 0,
    location: { lat: 12.9716, lng: 77.5946 },
    distance: 0,
    alerts: [],
  },
];

const VehiclePage = () => {
  const [vehicles, setVehicles] = useState(() => {
    const stored = localStorage.getItem("vehicles");
    return stored ? JSON.parse(stored) : initialVehicles;
  });

  const [editingVehicle, setEditingVehicle] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    status: "Idle",
    battery: 100,
    fuel: 100,
  });

  // Persist vehicles
  useEffect(() => {
    localStorage.setItem("vehicles", JSON.stringify(vehicles));
  }, [vehicles]);

  // Telemetry simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles((prev) =>
        prev.map((v) => {
          const newVehicle = { ...v };

          newVehicle.battery = newVehicle.battery ?? 100;
          newVehicle.fuel = newVehicle.fuel ?? 100;
          newVehicle.speed = newVehicle.speed ?? 0;
          newVehicle.distance = newVehicle.distance ?? 0;
          newVehicle.location = newVehicle.location ?? { lat: 0, lng: 0 };
          newVehicle.alerts = newVehicle.alerts ?? [];

          // Random speed 0-120 km/h if in use
          newVehicle.speed = newVehicle.status === "In Use" ? getRandom(0, 120) : 0;

          // Battery logic
          if (newVehicle.status === "In Use") {
            newVehicle.battery -= getRandom(1, 2);
            if (newVehicle.battery <= 0) {
              newVehicle.battery = 0;
              newVehicle.status = "Maintenance";
            }
          } else if (newVehicle.status === "Idle") {
            newVehicle.battery -= 0.1;
            if (newVehicle.battery < 0) newVehicle.battery = 0;
          }

          // Distance / Engine wear
          if (newVehicle.status === "In Use") {
            newVehicle.distance += newVehicle.speed * 0.01;
          }

          // Needs Service after 1000 km
          if (newVehicle.distance >= 1000 && newVehicle.status !== "Maintenance") {
            newVehicle.status = "Needs Service";
          }

          // Random location change
          if (newVehicle.status === "In Use") {
            newVehicle.location = {
              lat: newVehicle.location.lat + getRandom(-0.001, 0.001),
              lng: newVehicle.location.lng + getRandom(-0.001, 0.001),
            };
          }

          // Alerts: overspeed
          if (newVehicle.speed > 100) {
            newVehicle.alerts.push({ type: "Overspeeding", time: new Date() });
          }

          return newVehicle;
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Add or update vehicle
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingVehicle) {
      setVehicles((prev) =>
        prev.map((v) =>
          v.id === editingVehicle.id ? { ...v, ...formData, battery: Number(formData.battery), fuel: Number(formData.fuel) } : v
        )
      );
      setEditingVehicle(null);
    } else {
      const newVehicle = {
        id: Date.now(),
        ...formData,
        battery: Number(formData.battery),
        fuel: Number(formData.fuel),
        speed: 0,
        location: { lat: 0, lng: 0 },
        distance: 0,
        alerts: [],
      };
      setVehicles((prev) => [...prev, newVehicle]);
    }
    setFormData({ name: "", status: "Idle", battery: 100, fuel: 100 });
  };

  const handleEdit = (v) => {
    setEditingVehicle(v);
    setFormData({
      name: v.name,
      status: v.status,
      battery: v.battery,
      fuel: v.fuel,
    });
  };

  const handleDelete = (id) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  };

  return (
    <div className="main-content vehicle-page">
      <h2>Fleet Vehicles</h2>

      <form className="auth-form" onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <h3>{editingVehicle ? "Edit Vehicle" : "Add Vehicle"}</h3>
        <input
          name="name"
          placeholder="Vehicle Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Idle">Idle</option>
          <option value="In Use">In Use</option>
          <option value="Needs Service">Needs Service</option>
          <option value="Maintenance">Maintenance</option>
        </select>
        <input
          type="number"
          name="battery"
          placeholder="Battery %"
          value={formData.battery}
          onChange={handleChange}
          min={0}
          max={100}
          required
        />
        <input
          type="number"
          name="fuel"
          placeholder="Fuel %"
          value={formData.fuel}
          onChange={handleChange}
          min={0}
          max={100}
          required
        />
        <button type="submit">{editingVehicle ? "Update" : "Add"}</button>
      </form>

      <div className="dashboard-grid-full">
        {vehicles.map((v) => (
          <div key={v.id} className="dashboard-card-full">
            <h3>{v.name}</h3>
            <p>Status: <strong>{v.status || "Unknown"}</strong></p>
            <p>Battery: {(v.battery ?? 0).toFixed(1)}%</p>
            <p>Fuel: {(v.fuel ?? 0).toFixed(1)}%</p>
            <p>Speed: {(v.speed ?? 0).toFixed(1)} km/h</p>
            <p>Distance: {(v.distance ?? 0).toFixed(1)} km</p>
            <p>
              Location: {(v.location?.lat ?? 0).toFixed(4)}, {(v.location?.lng ?? 0).toFixed(4)}
            </p>
            {(v.alerts?.length > 0) && (
              <p style={{ color: "#e74c3c", fontSize: "14px" }}>
                🚨 Alerts: {v.alerts.length}
              </p>
            )}
            <div style={{ marginTop: "10px", display: "flex", gap: "8px" }}>
              <button style={{ background: "#f39c12", color: "#fff" }} onClick={() => handleEdit(v)}>Edit</button>
              <button style={{ background: "#e74c3c", color: "#fff" }} onClick={() => handleDelete(v.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehiclePage;
