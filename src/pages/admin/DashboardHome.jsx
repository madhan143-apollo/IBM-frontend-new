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
        <h1>📊 Admin Dashboard</h1>
        <p>Welcome back, <strong>{loggedUser?.name || "Admin"}</strong>! 👋</p>
      </div>

      <div className="cards">
        <div className="card success">
          <h3>Total Tickets</h3>
          <div className="card-value">20</div>
          <div className="card-subtitle">All support requests</div>
        </div>

        <div className="card warning">
          <h3>Open Tickets</h3>
          <div className="card-value">8</div>
          <div className="card-subtitle">Awaiting resolution</div>
        </div>

        <div className="card">
          <h3>Closed Tickets</h3>
          <div className="card-value">12</div>
          <div className="card-subtitle">Resolved today</div>
        </div>
      </div>

      <div className="charts">
        <div className="chart-box">
          <div style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "10px", color: "#1a202c" }}>📈 Ticket Trends</h3>
            <p style={{ color: "#718096", fontSize: "14px" }}>Weekly performance chart</p>
          </div>
        </div>

        <div className="chart-box">
          <div style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "10px", color: "#1a202c" }}>⏱️ Response Time</h3>
            <p style={{ color: "#718096", fontSize: "14px" }}>Average resolution metrics</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "40px", background: "white", padding: "24px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)" }}>
        <h3>📋 Recent Activity</h3>
        <div style={{ marginTop: "20px" }}>
          <p style={{ color: "#718096", fontSize: "14px" }}>No recent activity to display</p>
        </div>
      </div>
    </div>
  );
}