import { useState } from "react";
import TicketForm from "../components/TicketForm";
import TicketList from "../components/TicketList";
import StatsDashboard from "../components/StatsDashboard";
import "../../styles/dashboard.css";

function HomePage() {

  const [refreshCounter, setRefreshCounter] = useState(0);
  const [currentRole, setCurrentRole] = useState("user");

  const triggerRefresh = () => {
    setRefreshCounter((prev) => prev + 1);
  };

  return (

    <div className="dashboard-wrapper">

      {/* ROLE SWITCHER */}
      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <select
          className="form-select"
          value={currentRole}
          onChange={(e) => setCurrentRole(e.target.value)}
          style={{ maxWidth: "180px" }}
        >
          <option value="user">User Panel</option>
          <option value="admin">Admin Panel</option>
        </select>

        {/* DEBUG / ROLE INDICATOR */}
        <span style={{ color: "#94a3b8", fontSize: "14px" }}>
          Current Role: <strong>{currentRole}</strong>
        </span>
      </div>

      <h1 className="main-title">Support Ticket System</h1>

      {/* USER CAN CREATE TICKETS */}
      <div className="section-block dashboard-card">
        <TicketForm onTicketCreated={triggerRefresh} />
      </div>

      {/* OPTIONAL: SHOW STATS ONLY TO ADMIN */}
      {currentRole === "admin" && (
        <div className="section-block dashboard-card">
          <StatsDashboard refreshSignal={refreshCounter} />
        </div>
      )}

      {/* TICKET LIST */}
      <div className="section-block dashboard-card">
        <TicketList
          refreshSignal={refreshCounter}
          currentRole={currentRole}
        />
      </div>

    </div>
  );
}

export default HomePage;
