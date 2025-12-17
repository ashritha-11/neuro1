import React from "react";
import "./Dashboard.css";
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from "recharts";

const weeklyTrips = [ { day: "Mon", trips: 22 }, { day: "Tue", trips: 35 }, { day: "Wed", trips: 30 }, { day: "Thu", trips: 28 }, { day: "Fri", trips: 41 }, { day: "Sat", trips: 52 }, { day: "Sun", trips: 48 } ];
const driverEarnings = [ { day: "Mon", cash: 520 }, { day: "Tue", cash: 620 }, { day: "Wed", cash: 710 }, { day: "Thu", cash: 565 }, { day: "Fri", cash: 830 }, { day: "Sat", cash: 900 }, { day: "Sun", cash: 780 } ];
const drivingScoreData = [ { name: "Score", value: 87 }, { name: "Remaining", value: 13 } ];

export default function DriverDashboard() {
  return (
    <div className="dashboard-container">
      <div className="overview-header">
        <h2>Driver Dashboard</h2>
        <div className="small muted">Your trips & earnings</div>
      </div>

      <div className="cards-grid">
        <div className="stat-card"><div className="stat-title">Today's Trips</div><div className="stat-value">22</div></div>
        <div className="stat-card"><div className="stat-title">Today's Earnings</div><div className="stat-value">₹2,345</div></div>
        <div className="stat-card"><div className="stat-title">Distance Covered</div><div className="stat-value">182 km</div></div>
        <div className="stat-card"><div className="stat-title">Driver Rating</div><div className="stat-value">4.7 ⭐</div></div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h4>Weekly Trips</h4>
          <ResponsiveContainer width="100%" height={220}><LineChart data={weeklyTrips}><XAxis dataKey="day" /><Line dataKey="trips" stroke="#0b3d91" strokeWidth={2} /><Tooltip/></LineChart></ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Weekly Earnings</h4>
          <ResponsiveContainer width="100%" height={220}><BarChart data={driverEarnings}><XAxis dataKey="day" /><Bar dataKey="cash" fill="#ff9900" /><Tooltip/></BarChart></ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Driving Score</h4>
          <ResponsiveContainer width="100%" height={220}><PieChart><Pie data={drivingScoreData} dataKey="value" outerRadius={70} label>{drivingScoreData.map((e,i)=> <Cell key={i} fill={i===0?"#0b3d91":"#e0e6ff"} />)}</Pie></PieChart></ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
