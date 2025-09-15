import React, { useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa"; // ✅ Pen + Trash icons

function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(task.content);

  const handleToggleComplete = () => {
    onUpdate(task._id, { completed: !task.completed });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (editContent.trim()) {
      onUpdate(task._id, { content: editContent });
      setIsEditing(false);
    }
  };

  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        margin: "0.5rem 0",
        padding: "0.5rem",
        border: "1px solid #ddd",
        borderRadius: "5px",
      }}
    >
      {/* Edit or display mode */}
      {isEditing ? (
        <form onSubmit={handleEditSubmit} style={{ flex: 1, marginRight: "0.5rem" }}>
          <input
            type="text"
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            style={{ width: "100%" }}
          />
        </form>
      ) : (
        <span
          style={{
            flex: 1,
            marginRight: "0.5rem",
            textDecoration: task.completed ? "line-through" : "none",
          }}
        >
          {task.content}
        </span>
      )}

      {/* 🔘 Toggle button */}
      <button
        onClick={handleToggleComplete}
        style={{
          padding: "0.3rem 0.8rem",
          background: task.completed ? "green" : "orange",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {task.completed ? "Completed ✅" : "Incomplete ⏳"}
      </button>

      <div style={{ display: "flex", gap: "0.5rem", marginLeft: "0.5rem" }}>
        {isEditing ? (
          <button onClick={handleEditSubmit}>Save</button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "1.2rem",
              color: "#007bff",
            }}
          >
            <FaPen /> {/* ✏️ Pen Icon */}
          </button>
        )}
        <button
          onClick={() => onDelete(task._id)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "red",
            fontSize: "1.2rem",
          }}
        >
          <FaTrash /> {/* 🗑️ Trash Icon */}
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
