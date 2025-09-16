import React, { useState } from 'react';
import { createTask } from '../services/taskService';

function AddTaskForm({ fetchTasks }) {
  const [title, setTitle] = useState("");
  const [listName, setListName] = useState("Personal");
  const [notes, setNotes] = useState("");

  const handleAdd = async () => {
    if (!title) return alert("Title is required");
    try {
      await createTask({ title, listName, notes });
      setTitle("");
      setNotes("");
      fetchTasks(); // Call fetchTasks from parent to refresh the list
    } catch (err) {
      console.error(err);
      alert("Failed to add task.");
    }
  };

  return (
    <div className="add-task-form">
      <h3>Manual Task Entry</h3>
      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <select value={listName} onChange={(e) => setListName(e.target.value)}>
        <option>Personal</option>
        <option>Work</option>
        <option>Grocery</option>
      </select>
      <button onClick={handleAdd} className="primary">Add Task</button>
    </div>
  );
}

export default AddTaskForm;