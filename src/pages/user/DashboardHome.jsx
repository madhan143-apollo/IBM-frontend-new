import { useEffect, useState } from "react";

export default function DashboardHome() {
  const [loggedUser, setLoggedUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedUser"));
    setLoggedUser(user);
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>🏠 User Dashboard</h1>
        <p>Welcome back, <strong>{loggedUser?.name || "User"}</strong>! 👋</p>
      </div>

      <div className="cards">
        <div className="card success">
          <h3>Total Tickets</h3>
          <div className="card-value">12</div>
          <div className="card-subtitle">Your support requests</div>
        </div>

        <div className="card warning">
          <h3>Open Tickets</h3>
          <div className="card-value">5</div>
          <div className="card-subtitle">Awaiting support</div>
        </div>

        <div className="card">
          <h3>Closed Tickets</h3>
          <div className="card-value">7</div>
          <div className="card-subtitle">Resolved</div>
        </div>
      </div>

      <div className="charts">
        <div className="chart-box">
          <div style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "10px", color: "#1a202c" }}>📈 Ticket Timeline</h3>
            <p style={{ color: "#718096", fontSize: "14px" }}>Your support history</p>
          </div>
        </div>

        <div className="chart-box">
          <div style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "10px", color: "#1a202c" }}>🎯 Support Statistics</h3>
            <p style={{ color: "#718096", fontSize: "14px" }}>Performance overview</p>
          </div>
        </div>

        <div className="chart-box">
          <div style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "10px", color: "#1a202c" }}>⭐ Satisfaction</h3>
            <p style={{ color: "#718096", fontSize: "14px" }}>Quality feedback</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "40px", background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)" }}>
        <h3>💡 Support Tips</h3>
        <div className="stats-grid" style={{ marginTop: "20px" }}>
          <div className="stat-item">
            <div className="stat-label">Avg Response Time</div>
            <div className="stat-value">2h</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Resolution Rate</div>
            <div className="stat-value">95%</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Your Rating</div>
            <div className="stat-value">5.0</div>
          </div>
        </div>
      </div>
    </div>
  );
}