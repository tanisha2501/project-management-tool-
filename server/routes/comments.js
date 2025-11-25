const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');

// ✅ GET comments for a specific task
router.get('/:taskId', async (req, res) => {
  try {
    const comments = await Comment.find({ task: req.params.taskId }).populate('author', 'email');
    res.json(comments);
  } catch (err) {
    console.error('GET /comments error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ POST a new comment
router.post('/', async (req, res) => {
  try {
    const { text, taskId, projectId, author } = req.body;
    const comment = new Comment({ text, task: taskId, project: projectId, author });
    await comment.save();
    const populated = await comment.populate('author', 'email');

    // emit new comment event
    const io = req.app.get('io');
    io.to(String(projectId || 'global')).emit('newComment', populated);

    res.json(populated);
  } catch (err) {
    console.error('POST /comments error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;





