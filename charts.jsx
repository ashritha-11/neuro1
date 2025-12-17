import React from "react";
import { Line, Bar, Doughnut, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title
);

export default function Charts() {
  const chartData = {
    revenue: {
      labels: ["Jan", "Feb", "Mar", "Apr"],
      datasets: [
        {
          label: "Revenue",
          data: [5000, 7000, 6000, 9000],
          borderColor: "#1e90ff",
          backgroundColor: "rgba(30,144,255,0.3)",
        },
      ],
    },
    users: {
      labels: ["Active", "Inactive", "Pending", "Suspended"],
      datasets: [
        {
          label: "Users",
          data: [50, 20, 15, 5],
          backgroundColor: ["#1e90ff", "#ffbb28", "#ff4d4d", "#00c49f"],
        },
      ],
    },
    tasks: {
      labels: ["Completed", "Pending", "In Progress", "Overdue"],
      datasets: [
        {
          label: "Tasks",
          data: [120, 40, 80, 20],
          backgroundColor: ["#ff4d4d", "#ffbb28", "#1e90ff", "#00c49f"],
        },
      ],
    },
    projects: {
      labels: ["Project A", "Project B", "Project C", "Project D"],
      datasets: [
        {
          label: "Progress %",
          data: [70, 50, 80, 60],
          backgroundColor: ["#00c49f", "#ff4d4d", "#1e90ff", "#ffbb28"],
        },
      ],
    },
  };

  return (
    <div className="charts-page">
      <h1>Charts</h1>
      <div className="charts-grid-full">
        <div className="chart-container-full">
          <Line data={chartData.revenue} />
        </div>
        <div className="chart-container-full">
          <Doughnut data={chartData.users} />
        </div>
        <div className="chart-container-full">
          <Bar data={chartData.tasks} />
        </div>
        <div className="chart-container-full">
          <Pie data={chartData.projects} />
        </div>
      </div>
    </div>
  );
}