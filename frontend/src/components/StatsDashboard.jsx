import { useEffect, useState } from "react";
import { fetchTicketStats } from "../api/ticketApi";

function StatsDashboard({ refreshSignal }) {

  const [statsData, setStatsData] = useState(null);

  const loadStats = async () => {
    try {
      const response = await fetchTicketStats();
      setStatsData(response.data);
    } catch (error) {
      console.log("Stats error:", error);
    }
  };

  useEffect(() => {
    loadStats();
  }, [refreshSignal]);

  if (!statsData) {
    return <p>Loading stats...</p>;
  }

  return (
    <div>

      <h2>Ticket Stats</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <div style={{ border: "1px solid #ccc", padding: "12px" }}>
          <h3>Total Tickets</h3>
          <p>{statsData.total_tickets}</p>
        </div>

        <div style={{ border: "1px solid #ccc", padding: "12px" }}>
          <h3>Open Tickets</h3>
          <p>{statsData.open_tickets}</p>
        </div>

        <div style={{ border: "1px solid #ccc", padding: "12px" }}>
          <h3>Avg / Day</h3>
          <p>{statsData.avg_tickets_per_day}</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: "30px" }}>

        <div>
          <h3>Priority Breakdown</h3>
          {Object.entries(statsData.priority_breakdown).map(
            ([key, value]) => (
              <div key={key}>
                {key}: {value}
              </div>
            )
          )}
        </div>

        <div>
          <h3>Category Breakdown</h3>
          {Object.entries(statsData.category_breakdown).map(
            ([key, value]) => (
              <div key={key}>
                {key}: {value}
              </div>
            )
          )}
        </div>

      </div>

    </div>
  );
}

export default StatsDashboard;
