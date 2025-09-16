import express from "express";
import { 
  getTasks, 
  createTask, 
  updateTask, 
  deleteTask, 
  toggleTaskStatus 
} from "../controllers/taskController.js";

const router = express.Router();

// Get all tasks (with optional filters: listName, status, keyword)
router.get("/", getTasks);

// Create a new task
router.post("/", createTask);

// Update an existing task by ID
router.put("/:id", updateTask);

// Delete a task by ID
router.delete("/:id", deleteTask);

// Toggle task status (done/undone)
router.patch("/toggle/:id", toggleTaskStatus);

export default router;
