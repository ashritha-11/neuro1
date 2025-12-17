import DashboardCard from "../../components/DashboardCard";
import Charts from "../../components/charts";

export default function CustomerDashboard() {
  const metrics = [
    { title: "Trips Booked", value: 10, color: "blue" },
    { title: "Trips Completed", value: 7, color: "green" },
    { title: "Pending Payments", value: 3, color: "red" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Customer Dashboard</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {metrics.map((m, idx) => <DashboardCard key={idx} {...m} />)}
      </div>
      <Charts role="customer" />
    </div>
  );
}