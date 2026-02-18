import { useEffect, useState } from "react";
import {
  fetchTicketList,
  updateTicketStatus,
  deleteTicketItem,
} from "../api/ticketApi";

function TicketList({ refreshSignal, currentRole }) {

  const [ticketItems, setTicketItems] = useState([]);

  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [searchText, setSearchText] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  // ---------- LOAD FROM BACKEND (SERVER FILTERING) ----------
  const loadTickets = async () => {
    setIsLoading(true);

    try {
      const response = await fetchTicketList({
        status: statusFilter,
        priority: priorityFilter,
        category: categoryFilter,
        search: searchText,
      });

      setTicketItems(response.data);
    } catch (error) {
      console.log("Load tickets error:", error);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    loadTickets();
  }, [refreshSignal, statusFilter, priorityFilter, categoryFilter, searchText]);

  // ---------- ADMIN ACTIONS ----------
  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      await updateTicketStatus(ticketId, {
        status: newStatus,
      });
      loadTickets();
    } catch (error) {
      console.log("Status update error:", error);
    }
  };

  const handleDeleteTicket = async (ticketId) => {
    try {
      await deleteTicketItem(ticketId);
      loadTickets();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  return (
    <div>

      <h2 className="section-title">Tickets</h2>

      {/* SEARCH */}
      <input
        className="form-input"
        placeholder="Search by title or description..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        style={{ marginBottom: "12px" }}
      />

      {/* FILTERS */}
      <div style={{ marginBottom: "16px", display: "flex", gap: "10px" }}>

        <select
          className="form-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="open">open</option>
          <option value="in_progress">in_progress</option>
          <option value="resolved">resolved</option>
          <option value="closed">closed</option>
        </select>

        <select
          className="form-select"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="">All Priority</option>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
          <option value="critical">critical</option>
        </select>

        <select
          className="form-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">All Category</option>
          <option value="billing">billing</option>
          <option value="technical">technical</option>
          <option value="account">account</option>
          <option value="general">general</option>
        </select>

      </div>

      {/* LOADING */}
      {isLoading && (
        <div className="empty-state">
          Loading tickets...
        </div>
      )}

      {/* EMPTY */}
      {!isLoading && ticketItems.length === 0 && (
        <div className="empty-state">
          No tickets found.
        </div>
      )}

      {/* LIST */}
      {!isLoading &&
        ticketItems.map((ticketItem) => (
          <div key={ticketItem.id} className="ticket-card">

            <h3 className="ticket-title">{ticketItem.title}</h3>

            <p className="ticket-description">
              {ticketItem.description}
            </p>

            <div className="badge-row">
              <span className="badge badge-category">
                {ticketItem.category}
              </span>

              <span className="badge badge-priority">
                {ticketItem.priority}
              </span>

              <span
                className={`badge badge-status badge-status-${ticketItem.status}`}
              >
                {ticketItem.status}
              </span>
            </div>

            {/* ADMIN CONTROLS */}
            {currentRole === "admin" && (
              <div style={{ marginTop: "12px", display: "flex", gap: "10px" }}>

                <select
                  className="form-select"
                  value={ticketItem.status}
                  onChange={(e) =>
                    handleStatusChange(ticketItem.id, e.target.value)
                  }
                  style={{ maxWidth: "170px" }}
                >
                  <option value="open">open</option>
                  <option value="in_progress">in_progress</option>
                  <option value="resolved">resolved</option>
                  <option value="closed">closed</option>
                </select>

                <button
                  className="action-button"
                  onClick={() => handleDeleteTicket(ticketItem.id)}
                >
                  Delete
                </button>

              </div>
            )}
          </div>
        ))}

    </div>
  );
}

export default TicketList;
