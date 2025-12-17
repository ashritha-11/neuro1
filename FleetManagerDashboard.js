import React from "react";
import "./Dashboard.css";
import { ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, XAxis, Tooltip } from "recharts";

const driverProductivity = [ { driver: "D1", score: 72 }, { driver: "D2", score: 84 }, { driver: "D3", score: 68 }, { driver: "D4", score: 91 } ];
const vehicleServiceStats = [ { name: "Good", value: 45 }, { name: "Needs Service", value: 12 }, { name: "Critical", value: 3 } ];
const fleetLoad = [ { type: "Mini", units: 21 }, { type: "Sedan", units: 14 }, { type: "SUV", units: 25 }, { type: "Truck", units: 9 } ];
const COLORS = ["#0b3d91", "#ff9900", "#ff5c5c"];

export default function FleetManagerDashboard() {
  return (
    <div className="dashboard-container">
      <div className="overview-header">
        <h2>Fleet Manager Dashboard</h2>
        <div className="small muted">Manage operations & vehicles</div>
      </div>

      <div className="cards-grid">
        <div className="stat-card"><div className="stat-title">Active Vehicles</div><div className="stat-value">62</div></div>
        <div className="stat-card"><div className="stat-title">Total Fleet</div><div className="stat-value">128</div></div>
        <div className="stat-card"><div className="stat-title">Active Trips</div><div className="stat-value">184</div></div>
        <div className="stat-card"><div className="stat-title">Weekly Revenue</div><div className="stat-value">₹12,340</div></div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h4>Vehicle Service</h4>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart><Pie data={vehicleServiceStats} dataKey="value" outerRadius={70} label>
              {vehicleServiceStats.map((e,i)=> <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie></PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Driver Productivity</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={driverProductivity}><XAxis dataKey="driver" /><Bar dataKey="score" fill="#0b3d91" /><Tooltip/></BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Fleet Load</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={fleetLoad}><XAxis dataKey="type" /><Bar dataKey="units" fill="#ff9900" /><Tooltip/></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
