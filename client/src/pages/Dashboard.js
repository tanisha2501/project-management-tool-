import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import API from '../api';
import ProjectBoard from '../components/ProjectBoard';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../styles/Dashboard.css';

const socket = io('http://localhost:5000');

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState('');
  const [projectForm, setProjectForm] = useState({ name: '', description: '' });
  const [taskForm, setTaskForm] = useState({ title: '', description: '', assignedTo: '' });
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);

  // Load projects and users
  useEffect(() => {
    const load = async () => {
      const p = await API.get('/projects');
      setProjects(p.data);
      const u = await API.get('/users');
      setUsers(u.data);
    };
    load();
  }, []);

  // Load tasks on project select
  useEffect(() => {
    if (!selectedProject) {
      setTasks([]);
      return;
    }

    const loadTasks = async () => {
      const res = await API.get(`/tasks?project=${selectedProject}`);
      setTasks(res.data);
      socket.emit('joinProject', selectedProject);
    };
    loadTasks();

    socket.on('newTask', (task) => {
      if (String(task.projectId) === String(selectedProject)) {
        setTasks((prev) => {
          const exists = prev.some((t) => t._id === task._id);
          return exists ? prev : [...prev, task];
        });
      }
    });

    socket.on('taskUpdated', (task) => {
      if (String(task.projectId) === String(selectedProject)) {
        setTasks((prev) => prev.map((t) => (t._id === task._id ? task : t)));
      }
    });

    return () => {
      socket.emit('leaveProject', selectedProject);
      socket.off('newTask');
      socket.off('taskUpdated');
    };
  }, [selectedProject]);

  // Create project
  const createProject = async (e) => {
    e.preventDefault();
    const res = await API.post('/projects', projectForm);
    setProjects((prev) => [...prev, res.data]);
    setProjectForm({ name: '', description: '' });
    toast.success('🎉 Project created successfully!');
  };

  // Create task
  const createTask = async (e) => {
    e.preventDefault();
    if (!selectedProject) return toast.error('⚠️ Please select a project first.');

    const body = { ...taskForm, projectId: selectedProject };
    await API.post('/tasks', body);
    setTaskForm({ title: '', description: '', assignedTo: '' });
    toast.success('✅ Task added successfully!');
  };

  const updateTask = async (id, data) => {
    const res = await API.put(`/tasks/${id}`, data);
    setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
  };

  return (
      <div className="dashboard-container">
        <h2 className="main-title">🚀 Project Dashboard</h2>

        {/* Project creation form */}
        <form onSubmit={createProject} className="project-form">
          <input
            placeholder="Project name"
            value={projectForm.name}
            onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
            required
          />
          <input
            placeholder="Description"
            value={projectForm.description}
            onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
          />
          <button type="submit" className="btn-primary">Create Project</button>
        </form>

        {/* Select project */}
        <select
          className="dropdown"
          onChange={(e) => setSelectedProject(e.target.value)}
          value={selectedProject}
        >
          <option value="">-- Select Project --</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>

        {selectedProject && (
          <>
            <h3 className="section-title">📝 Add Task to Selected Project</h3>

            {/* Add Task Form */}
            <form onSubmit={createTask} className="task-form">
              <input
                placeholder="Title"
                value={taskForm.title}
                onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                required
              />
              <input
                placeholder="Description"
                value={taskForm.description}
                onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
              />
              <select
                value={taskForm.assignedTo}
                onChange={(e) => setTaskForm({ ...taskForm, assignedTo: e.target.value })}
              >
                <option value="">Assignee (optional)</option>
                {users.map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.email}
                  </option>
                ))}
              </select>
              <button type="submit" className="btn-primary">Add Task</button>
            </form>

            <div className="project-board">
              <ProjectBoard tasks={tasks} onUpdateTask={updateTask} projectId={selectedProject} />
            </div>
          </>
        )}

        <ToastContainer position="top-right" autoClose={2000} hideProgressBar={false} />
      </div>

  );
}




