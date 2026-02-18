import { useState } from "react";
import TicketForm from "../components/TicketForm";
import TicketList from "../components/TicketList";
import StatsDashboard from "../components/StatsDashboard";

function HomePage() {

  const [refreshCounter, setRefreshCounter] = useState(0);

  const triggerRefresh = () => {
    setRefreshCounter((prev) => prev + 1);
  };

  return (
    <div>
      <h1>Support Ticket System</h1>

      <TicketForm onTicketCreated={triggerRefresh} />

      <hr />

      <StatsDashboard refreshSignal={refreshCounter} />

      <hr />

      <TicketList refreshSignal={refreshCounter} />
    </div>
  );
}

export default HomePage;
