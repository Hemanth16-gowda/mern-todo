import React, { useState, useEffect } from "react";
import { apiRequest } from "../api";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await apiRequest("/tasks");
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    }
  };

  const handleAddTask = async (content) => {
    try {
      const newTask = await apiRequest("/tasks", "POST", { content });
      setTasks([newTask, ...tasks]); // add at top
    } catch (err) {
      console.error("Failed to add task:", err);
    }
  };

  const handleUpdateTask = async (id, updates) => {
    try {
      const updated = await apiRequest(`/tasks/${id}`, "PUT", updates);
      setTasks(tasks.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      console.error("Failed to update task:", err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await apiRequest(`/tasks/${id}`, "DELETE");
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <h2>Your Tasks</h2>
      <TaskForm onAdd={handleAddTask} />
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.length === 0 ? (
          <p>No tasks yet. Add one above! 🚀</p>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          ))
        )}
      </ul>
    </div>
  );
}

export default TaskList;
