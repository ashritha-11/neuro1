import DashboardCard from "../../components/DashboardCard";
import Charts from "../../components/charts";

export default function FleetManagerDashboard() {
  const metrics = [
    { title: "Total Vehicles", value: 20, color: "purple" },
    { title: "Active Drivers", value: 12, color: "green" },
    { title: "Trips Assigned", value: 40, color: "blue" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Fleet Manager Dashboard</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {metrics.map((m, idx) => <DashboardCard key={idx} {...m} />)}
      </div>
      <Charts role="fleetmanager" />
    </div>
  );
}