import React from "react";

export default function Dashboard() {
  const dashboardCards = [
    { title: "Revenue", value: "$12,500", color: "#1e90ff" },
    { title: "Users", value: "1,245", color: "#ffbb28" },
    { title: "Tasks", value: "320", color: "#ff4d4d" },
    { title: "Projects", value: "24", color: "#00c49f" },
  ];

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      <div className="dashboard-grid-full">
        {dashboardCards.map((card, idx) => (
          <div
            key={idx}
            className="dashboard-card-full"
            style={{ backgroundColor: card.color, color: "#fff" }}
          >
            <h2>{card.title}</h2>
            <p>{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}