require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const server = http.createServer(app);

// Socket.io
const { Server } = require('socket.io');
const io = new Server(server, {
  cors: { origin: '*' }
});
app.set('io', io);

connectDB();
app.use(cors());
app.use(express.json());

// routes
app.use('/api/auth', require('./routes/auth')); // ✅ Correct auth route
app.use('/api/projects', require('./routes/projects'));
app.use('/api/tasks', require('./routes/tasks'));
app.use('/api/comments', require('./routes/comments'));
app.use('/api/users', require('./routes/users')); // ❌ Remove or comment this line



io.on('connection', (socket) => {
  console.log('socket connected', socket.id);

  socket.on('joinProject', (projectId) => {
    socket.join(projectId);
  });

  socket.on('leaveProject', (projectId) => {
    socket.leave(projectId);
  });

  socket.on('taskUpdated', (payload) => {
    // broadcast to room
    io.to(payload.projectId).emit('taskUpdated', payload);
  });

  socket.on('newComment', (payload) => {
    io.to(payload.projectId).emit('newComment', payload);
  });

  socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on ${PORT}`));
