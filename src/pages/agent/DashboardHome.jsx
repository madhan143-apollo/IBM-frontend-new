import { useEffect, useState } from "react";

export default function DashboardHome() {
  const [loggedUser, setLoggedUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedUser"));
    setLoggedUser(user);
  }, []);

  return (
    <div>
      <div className="dashboard-header">
        <h1>🎯 Agent Dashboard</h1>
        <p>Welcome back, <strong>{loggedUser?.name || "Agent"}</strong>! 👋</p>
      </div>

      <div className="cards">
        <div className="card success">
          <h3>Assigned Tickets</h3>
          <div className="card-value">5</div>
          <div className="card-subtitle">Your queue</div>
        </div>

        <div className="card">
          <h3>Resolved Tickets</h3>
          <div className="card-value">3</div>
          <div className="card-subtitle">This month</div>
        </div>

        <div className="card warning">
          <h3>Pending Tickets</h3>
          <div className="card-value">2</div>
          <div className="card-subtitle">Awaiting action</div>
        </div>
      </div>

      <div className="charts">
        <div className="chart-box">
          <div style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "10px", color: "#1a202c" }}>📊 Performance</h3>
            <p style={{ color: "#718096", fontSize: "14px" }}>Your productivity metrics</p>
          </div>
        </div>

        <div className="chart-box">
          <div style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "10px", color: "#1a202c" }}>⭐ Quality Score</h3>
            <p style={{ color: "#718096", fontSize: "14px" }}>Customer satisfaction: 4.7/5</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "40px", background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)" }}>
        <h3>📋 Next Steps</h3>
        <div className="stats-grid" style={{ marginTop: "20px" }}>
          <div className="stat-item">
            <div className="stat-label">Avg Response Time</div>
            <div className="stat-value">15m</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Resolution Rate</div>
            <div className="stat-value">92%</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Customer Rating</div>
            <div className="stat-value">4.7</div>
          </div>
        </div>
      </div>
    </div>
  );
}