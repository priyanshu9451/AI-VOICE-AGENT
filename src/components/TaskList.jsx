import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { getTasks, deleteTask, toggleTask } from "../services/taskService";
import "../App.css"; // Ensure this is imported

// Use forwardRef to allow App.jsx to call fetchTasks
const TaskList = forwardRef((props, ref) => {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks from backend
  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Expose fetchTasks to parent component (App.jsx)
  useImperativeHandle(ref, () => ({
    fetchTasks
  }));

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  const handleToggle = async (id) => {
    await toggleTask(id);
    fetchTasks();
  };

  // Helper function to determine the task status text and class
  const getStatus = (isCompleted) => {
    if (isCompleted) {
      return { text: "Completed", class: "completed" };
    }
    return { text: "In Progress", class: "in-progress" };
  };

  return (
    <div className="task-list-container">
      {tasks.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888" }}>
          No tasks found. Add one manually or by voice!
        </p>
      ) : (
        tasks.map((task) => {
          const status = getStatus(task.status);
          return (
            <div key={task.id} className="task-item-card">
              <div className="task-info">
                {/* Display category */}
                <div className="task-category">{task.category}</div>
                <span className="task-title">{task.title}</span>
                {task.notes && <span className="task-notes">{task.notes}</span>}
              </div>
              <div className="task-actions">
                {/* Status indicator */}
                <div className={`status-indicator ${status.class}`}>
                  {status.text}
                </div>
                {/* Action buttons */}
                <button className="btn-done" onClick={() => handleToggle(task.id)}>
                  {task.status ? "Undo" : "Done"}
                </button>
                <button className="btn-delete" onClick={() => handleDelete(task.id)}>
                  Delete
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
});

export default TaskList;