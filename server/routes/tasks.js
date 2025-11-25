const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// create a task
router.post('/', async (req,res) => {
  try {
    const task = new Task(req.body); // must include projectId
    await task.save();
    // emit socket event
    const io = req.app.get('io');
    io.to(String(task.projectId)).emit('newTask', task);
    res.json(task);
  } catch(err){ res.status(500).json({ error: err.message }); }
});

// get tasks by project id query ?project=PROJECTID
router.get('/', async (req,res) => {
  try {
    const { project } = req.query;
    const filter = project ? { projectId: project } : {};
    const tasks = await Task.find(filter).populate('assignedTo','email');
    res.json(tasks);
  } catch(err){ res.status(500).json({ error: err.message }); }
});

// update task (status/assignedTo)
router.put('/:id', async (req,res) => {
  try {
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('assignedTo','email');
    const io = req.app.get('io');
    if(updated) io.to(String(updated.projectId)).emit('taskUpdated', updated);
    res.json(updated);
  } catch(err){ res.status(500).json({ error: err.message }); }
});

module.exports = router;


