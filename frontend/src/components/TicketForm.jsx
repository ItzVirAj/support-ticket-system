import { useState } from "react";
import {
  createTicketItem,
  classifyTicketText,
} from "../api/ticketApi";

function TicketForm({ onTicketCreated }) {

  const [titleInput, setTitleInput] = useState("");
  const [descriptionInput, setDescriptionInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("general");
  const [priorityInput, setPriorityInput] = useState("medium");

  const handleAutoClassify = async () => {
    try {
      const response = await classifyTicketText(descriptionInput);

      setCategoryInput(response.data.suggested_category);
      setPriorityInput(response.data.suggested_priority);

    } catch (error) {
      console.log("Classify error:", error);
    }
  };

  const handleSubmitTicket = async (event) => {
    event.preventDefault();

    try {
      await createTicketItem({
        title: titleInput,
        description: descriptionInput,
        category: categoryInput,
        priority: priorityInput,
      });

      // trigger list refresh in parent
      if (onTicketCreated) {
        onTicketCreated();
      }

      setTitleInput("");
      setDescriptionInput("");
      setCategoryInput("general");
      setPriorityInput("medium");

      alert("Ticket created");

    } catch (error) {
      console.log("Create error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmitTicket}>

      <h2>Create Ticket</h2>

      <input
        placeholder="Title"
        value={titleInput}
        onChange={(e) => setTitleInput(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Describe issue"
        value={descriptionInput}
        onChange={(e) => setDescriptionInput(e.target.value)}
      />

      <br /><br />

      <button type="button" onClick={handleAutoClassify}>
        Auto Classify
      </button>

      <br /><br />

      <div>Category: {categoryInput}</div>
      <div>Priority: {priorityInput}</div>

      <br />

      <button type="submit">
        Create Ticket
      </button>

    </form>
  );
}

export default TicketForm;
