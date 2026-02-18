import { useEffect } from "react";
import { fetchTicketList } from "../api/ticketApi";


function HomePage() {

  useEffect(() => {
    fetchTicketList()
      .then((response) => {
        console.log("Tickets:", response.data);
      })
      .catch((error) => {
        console.log("API error:", error);
      });
  }, []);

  return (
    <div>
      <h1>Support Ticket System</h1>
    </div>
  );
}

export default HomePage;
