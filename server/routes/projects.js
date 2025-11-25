const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// get all projects
router.get('/', async (req,res) => {
  try {
    const projects = await Project.find().populate('members','email');
    res.json(projects);
  } catch(err){ res.status(500).json({ error: err.message }); }
});

// create project (body: { name, description, members: [userId...] })
router.post('/', async (req,res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.json(project);
  } catch(err){ res.status(500).json({ error: err.message }); }
});

module.exports = router;

