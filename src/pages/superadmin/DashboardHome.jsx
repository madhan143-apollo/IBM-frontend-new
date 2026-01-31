import { useEffect, useState } from "react";

export default function DashboardHome() {
  const [loggedUser, setLoggedUser] = useState(null);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStaff: 0,
    totalTickets: 0,
    openTickets: 0,
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedUser"));
    setLoggedUser(user);

    // Calculate statistics
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const allUsers = users.length;
    const staffMembers = users.filter((u) => u.role !== "user").length;

    setStats({
      totalUsers: allUsers,
      totalStaff: staffMembers,
      totalTickets: 120,
      openTickets: 15,
    });
  }, []);

  return (
    <div>
      <div className="dashboard-header">
        <h1>🎯 Super Admin Dashboard</h1>
        <p>Welcome back, <strong>{loggedUser?.name || "Super Admin"}</strong>! 👋</p>
      </div>

      <div className="cards">
        <div className="card">
          <h3>Total Users</h3>
          <div className="card-value">{stats.totalUsers}</div>
          <div className="card-subtitle">All registered users</div>
        </div>

        <div className="card success">
          <h3>Staff Members</h3>
          <div className="card-value">{stats.totalStaff}</div>
          <div className="card-subtitle">Agents & Admins</div>
        </div>

        <div className="card warning">
          <h3>Total Tickets</h3>
          <div className="card-value">{stats.totalTickets}</div>
          <div className="card-subtitle">All support tickets</div>
        </div>

        <div className="card danger">
          <h3>Open Tickets</h3>
          <div className="card-value">{stats.openTickets}</div>
          <div className="card-subtitle">Pending resolution</div>
        </div>
      </div>

      <div className="charts">
        <div className="chart-box">
          <div style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "10px", color: "#1a202c" }}>📊 System Activity</h3>
            <p style={{ color: "#718096", fontSize: "14px" }}>Chart visualization placeholder</p>
          </div>
        </div>

        <div className="chart-box">
          <div style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "10px", color: "#1a202c" }}>📈 Performance Metrics</h3>
            <p style={{ color: "#718096", fontSize: "14px" }}>Chart visualization placeholder</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "40px", background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)" }}>
        <h3>📋 Quick Stats</h3>
        <div className="stats-grid" style={{ marginTop: "20px" }}>
          <div className="stat-item">
            <div className="stat-label">Average Response Time</div>
            <div className="stat-value">2.4h</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Resolution Rate</div>
            <div className="stat-value">94%</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Customer Satisfaction</div>
            <div className="stat-value">4.8/5</div>
          </div>
        </div>
      </div>
    </div>
  );
}