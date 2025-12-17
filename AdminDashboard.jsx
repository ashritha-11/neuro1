import DashboardCard from "../../components/DashboardCard";
import Charts from "../../components/charts";

export default function AdminDashboard() {
  const metrics = [
    { title: "Total Drivers", value: 12, color: "orange" },
    { title: "Total Customers", value: 25, color: "blue" },
    { title: "Fleet Managers", value: 5, color: "purple" },
    { title: "Active Trips", value: 50, color: "green" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {metrics.map((m, idx) => <DashboardCard key={idx} {...m} />)}
      </div>
      <Charts role="admin" />
    </div>
  );
}