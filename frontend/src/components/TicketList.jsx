import { useEffect, useState } from "react";
import { fetchTicketList } from "../api/ticketApi";

function TicketList({ refreshSignal }) {

  const [ticketItems, setTicketItems] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const loadTickets = async () => {
    try {
      const response = await fetchTicketList();

      setTicketItems(response.data);

    } catch (error) {
      console.log("Load tickets error:", error);
    }
  };

  useEffect(() => {
    loadTickets();
  }, [refreshSignal]);

  const filteredTickets = ticketItems.filter((singleTicket) => {

    if (statusFilter && singleTicket.status !== statusFilter) return false;
    if (priorityFilter && singleTicket.priority !== priorityFilter) return false;
    if (categoryFilter && singleTicket.category !== categoryFilter) return false;

    return true;
  });

  return (
    <div>

      <h2>Tickets</h2>

      <div style={{ marginBottom: "16px" }}>
        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="open">open</option>
          <option value="in_progress">in_progress</option>
          <option value="resolved">resolved</option>
          <option value="closed">closed</option>
        </select>

        <select onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="">All Priority</option>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
          <option value="critical">critical</option>
        </select>

        <select onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All Category</option>
          <option value="billing">billing</option>
          <option value="technical">technical</option>
          <option value="account">account</option>
          <option value="general">general</option>
        </select>
      </div>

      {filteredTickets.map((ticketItem) => (
        <div
          key={ticketItem.id}
          style={{
            border: "1px solid #ccc",
            padding: "12px",
            marginBottom: "10px",
          }}
        >
          <h3>{ticketItem.title}</h3>
          <p>{ticketItem.description}</p>

          <div>Category: {ticketItem.category}</div>
          <div>Priority: {ticketItem.priority}</div>
          <div>Status: {ticketItem.status}</div>
        </div>
      ))}

    </div>
  );
}

export default TicketList;
