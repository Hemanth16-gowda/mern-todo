import React, { useState } from "react";

function TaskForm({ onAdd }) {
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onAdd(content); // ✅ call the function passed from parent
    setContent(""); // reset input
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "1rem 0" }}>
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Enter a new task"
        style={{ padding: "0.5rem", width: "70%", marginRight: "0.5rem" }}
      />
      <button
        type="submit"
        style={{
          padding: "0.5rem 1rem",
          background: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
