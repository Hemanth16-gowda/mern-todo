const Task = require('../models/Task');

// Create a new task
exports.createTask = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ message: 'Content is required' });

    const task = new Task({ content, user: req.user });
    await task.save();

    res.status(201).json(task);
  } catch (err) {
    console.error('Create Task error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all tasks for logged-in user
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error('Get Tasks error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update a specific task
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { content, completed } = req.body;

    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.user },
      { content, completed },
      { new: true }
    );

    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.json(task);
  } catch (err) {
    console.error('Update Task error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete a task
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findOneAndDelete({ _id: id, user: req.user });
    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.json({ message: 'Task deleted' });
  } catch (err) {
    console.error('Delete Task error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
