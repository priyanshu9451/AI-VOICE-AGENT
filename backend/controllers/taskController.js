import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// =========================================
// GET ALL TASKS (with optional filters)
// =========================================
export const getTasks = async (req, res) => {
  try {
    const { listName, status, keyword, category } = req.query;

    let filters = {};
    if (listName) filters.listName = listName;
    if (status !== undefined) filters.status = status === "true";
    if (category) filters.category = category;

    let tasks = await prisma.task.findMany({
      where: filters,
      orderBy: { createdAt: "desc" },
    });

    if (keyword) {
      tasks = tasks.filter(
        (task) =>
          task.title.toLowerCase().includes(keyword.toLowerCase()) ||
          (task.notes && task.notes.toLowerCase().includes(keyword.toLowerCase()))
      );
    }

    res.json(tasks);
  } catch (error) {
    console.error("Error getting tasks:", error);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
};

// =========================================
// CREATE A NEW TASK
// =========================================
export const createTask = async (req, res) => {
  try {
    const { title, listName, notes, dueDate, category } = req.body;
    if (!title || !listName) {
      return res.status(400).json({ error: "Title and listName are required" });
    }

    const newTask = await prisma.task.create({
      data: { 
        title, 
        listName, 
        notes, 
        dueDate: dueDate ? new Date(dueDate) : null,
        category, // New field to be stored
      },
    });

    res.status(201).json(newTask);
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ error: "Failed to create task" });
  }
};

// =========================================
// UPDATE TASK
// =========================================
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, listName, notes, dueDate, status, category } = req.body;

    const taskExists = await prisma.task.findUnique({ where: { id: Number(id) } });
    if (!taskExists) return res.status(404).json({ error: "Task not found" });

    const updatedTask = await prisma.task.update({
      where: { id: Number(id) },
      data: {
        title: title ?? taskExists.title,
        listName: listName ?? taskExists.listName,
        notes: notes ?? taskExists.notes,
        dueDate: dueDate ? new Date(dueDate) : taskExists.dueDate,
        status: status !== undefined ? status : taskExists.status,
        category: category ?? taskExists.category, // New field to be updated
      },
    });

    res.json(updatedTask);
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ error: "Failed to update task" });
  }
};

// =========================================
// DELETE TASK
// =========================================
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const taskExists = await prisma.task.findUnique({ where: { id: Number(id) } });
    if (!taskExists) return res.status(404).json({ error: "Task not found" });

    await prisma.task.delete({ where: { id: Number(id) } });
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ error: "Failed to delete task" });
  }
};

// =========================================
// MARK TASK DONE / UNDO
// =========================================
export const toggleTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await prisma.task.findUnique({ where: { id: Number(id) } });
    if (!task) return res.status(404).json({ error: "Task not found" });

    const updatedTask = await prisma.task.update({
      where: { id: Number(id) },
      data: { status: !task.status },
    });

    res.json(updatedTask);
  } catch (error) {
    console.error("Error toggling task status:", error);
    res.status(500).json({ error: "Failed to toggle task status" });
  }
};