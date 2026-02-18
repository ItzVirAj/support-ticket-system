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

    <h2 className="section-title">Create Ticket</h2>

    <div className="form-group">
      <input
        className="form-input"
        placeholder="Title"
        value={titleInput}
        onChange={(e) => setTitleInput(e.target.value)}
      />
    </div>

    <div className="form-group">
      <textarea
        className="form-textarea"
        placeholder="Describe issue"
        value={descriptionInput}
        onChange={(e) => setDescriptionInput(e.target.value)}
      />
    </div>

    <div className="form-group">
      <button
        type="button"
        className="action-button"
        onClick={handleAutoClassify}
      >
        Auto Classify
      </button>

      <button
        type="submit"
        className="action-button"
      >
        Create Ticket
      </button>
    </div>

    <div className="sub-info">
      Category: <b>{categoryInput}</b>
    </div>

    <div className="sub-info">
      Priority: <b>{priorityInput}</b>
    </div>

  </form>
);

}

export default TicketForm;
