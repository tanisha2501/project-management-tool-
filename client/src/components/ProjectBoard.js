import React from 'react';
import TaskCard from './TaskCard';
import '../styles/Dashboard.css';
import { ClipboardList, Clock, CheckCircle } from 'lucide-react'; // ✅ add icons

export default function ProjectBoard({ tasks = [], onUpdateTask, projectId }) {
  const columns = [
    { key: 'todo', label: 'To-Do', color: 'todo', icon: <ClipboardList size={18} /> },
    { key: 'in-progress', label: 'In Progress', color: 'inprogress', icon: <Clock size={18} /> },
    { key: 'done', label: 'Done', color: 'done', icon: <CheckCircle size={18} /> },
  ];

  return (
    <div className="project-board">
      {columns.map((col) => (
        <div key={col.key} className="column">
          <div className={`column-header ${col.color}`}>
            <span className="icon">{col.icon}</span>
            <h4>{col.label}</h4>
          </div>

          {tasks.filter((t) => t.status === col.key).map((t) => (
            <TaskCard
              key={t._id}
              task={t}
              onUpdateTask={onUpdateTask}
              projectId={projectId}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

