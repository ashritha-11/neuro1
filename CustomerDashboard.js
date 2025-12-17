import React from "react";
import "./Dashboard.css";
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from "recharts";

const customerSpending = [ { month: "Jan", spend: 1800 }, { month: "Feb", spend: 2100 }, { month: "Mar", spend: 1900 }, { month: "Apr", spend: 2500 }, { month: "May", spend: 2200 } ];
const customerTrips = [ { ride: "Route 1", count: 12 }, { ride: "Route 2", count: 9 }, { ride: "Route 3", count: 15 }, { ride: "Route 4", count: 8 } ];
const favRoutes = [ { name: "Mall Road", value: 22 }, { name: "City Center", value: 14 }, { name: "Airport Road", value: 19 } ];
const COLORS = ["#0b3d91", "#ff9900", "#ff5c5c"];

export default function CustomerDashboard() {
  return (
    <div className="dashboard-container">
      <div className="overview-header">
        <h2>Customer Dashboard</h2>
        <div className="small muted">Your bookings & spending</div>
      </div>

      <div className="cards-grid">
        <div className="stat-card"><div className="stat-title">Active Bookings</div><div className="stat-value">12</div></div>
        <div className="stat-card"><div className="stat-title">Total Trips</div><div className="stat-value">56</div></div>
        <div className="stat-card"><div className="stat-title">Total Spent</div><div className="stat-value">₹24,000</div></div>
        <div className="stat-card"><div className="stat-title">Upcoming Trips</div><div className="stat-value">3</div></div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h4>Spending Pattern</h4>
          <ResponsiveContainer width="100%" height={220}><LineChart data={customerSpending}><XAxis dataKey="month" /><Line dataKey="spend" stroke="#0b3d91" strokeWidth={2} /><Tooltip/></LineChart></ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Trip History</h4>
          <ResponsiveContainer width="100%" height={220}><BarChart data={customerTrips}><XAxis dataKey="ride" /><Bar dataKey="count" fill="#ff9900" /><Tooltip/></BarChart></ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Favorite Routes</h4>
          <ResponsiveContainer width="100%" height={220}><PieChart><Pie data={favRoutes} dataKey="value" outerRadius={70} label>{favRoutes.map((e,i)=> <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie></PieChart></ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
