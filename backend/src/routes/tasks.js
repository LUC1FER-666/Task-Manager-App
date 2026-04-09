const express = require('express');
const router = express.Router();
const store = require('../taskStore');

// GET /tasks - return all tasks
router.get('/', (req, res) => {
  const tasks = store.getAllTasks();
  res.json({ success: true, data: tasks });
});

// POST /tasks - create a new task
router.post('/', (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ success: false, error: 'Title is required and must be a non-empty string.' });
  }

  if (title.trim().length > 200) {
    return res.status(400).json({ success: false, error: 'Title must be 200 characters or fewer.' });
  }

  const task = store.createTask(title);
  res.status(201).json({ success: true, data: task });
});

// PATCH /tasks/:id - update task completed status
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;

  if (typeof completed !== 'boolean') {
    return res.status(400).json({ success: false, error: '"completed" must be a boolean.' });
  }

  const task = store.updateTask(id, completed);

  if (!task) {
    return res.status(404).json({ success: false, error: `Task with id "${id}" not found.` });
  }

  res.json({ success: true, data: task });
});

// DELETE /tasks/:id - delete a task
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = store.deleteTask(id);

  if (!deleted) {
    return res.status(404).json({ success: false, error: `Task with id "${id}" not found.` });
  }

  res.json({ success: true, message: 'Task deleted.' });
});

module.exports = router;
