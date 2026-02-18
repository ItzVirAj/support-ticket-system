import axios from "axios";

const backendClient = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// GET tickets
export const fetchTicketList = (filters = {}) => {
  return backendClient.get("/tickets/", {
    params: filters,
  });
};


// CREATE ticket
export const createTicketItem = (ticketData) => {
  return backendClient.post("/tickets/", ticketData);
};

// UPDATE ticket
export const updateTicketItem = (ticketId, dataBody) => {
  return backendClient.patch(`/tickets/${ticketId}/`, dataBody);
};

// STATS
export const fetchTicketStats = () => {
  return backendClient.get("/tickets/stats/");
};

// LLM classify
export const classifyTicketText = (descriptionText) => {
  return backendClient.post("/tickets/classify/", {
    description: descriptionText,
  });
};

export const updateTicketStatus = (ticketId, payloadData) => {
  return backendClient.patch(`/tickets/${ticketId}/`, payloadData);
};

export const deleteTicketItem = (ticketId) => {
  return backendClient.delete(`/tickets/${ticketId}/`);
};

