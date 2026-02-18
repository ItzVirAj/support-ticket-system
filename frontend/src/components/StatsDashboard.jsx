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

      <h2 className="section-title">Ticket Stats</h2>

      <div className="stats-grid">

        <div className="stat-card">
          <p className="stat-title">Total Tickets</p>
          <div className="stat-number">
            {statsData.total_tickets}
          </div>
        </div>

        <div className="stat-card">
          <p className="stat-title">Open Tickets</p>
          <div className="stat-number">
            {statsData.open_tickets}
          </div>
        </div>

        <div className="stat-card">
          <p className="stat-title">Avg / Day</p>
          <div className="stat-number">
            {statsData.avg_tickets_per_day}
          </div>
        </div>

      </div>

      <div className="breakdown-wrapper">

        <div className="breakdown-block">
          <h3 className="breakdown-title">Priority Breakdown</h3>

          {Object.entries(statsData.priority_breakdown).map(
            ([key, value]) => (
              <div key={key} className="breakdown-item">
                {key}: {value}
              </div>
            )
          )}
        </div>

        <div className="breakdown-block">
          <h3 className="breakdown-title">Category Breakdown</h3>

          {Object.entries(statsData.category_breakdown).map(
            ([key, value]) => (
              <div key={key} className="breakdown-item">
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
