import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import CommentBox from './CommentBox';

const Card = styled.div`
  background: #fff;
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 15px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(0,0,0,0.15);
  }
`;

const Title = styled.h4`
  margin: 0;
  color: #2b2b2b;
  font-size: 16px;
  font-weight: 600;
`;

const Desc = styled.p`
  color: #555;
  margin: 4px 0 8px;
  font-size: 14px;
`;

const Assignee = styled.small`
  display: block;
  color: #777;
  margin-bottom: 8px;
`;

const BtnGroup = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
`;

const Button = styled.button`
  flex: 1;
  border: none;
  background: ${props => props.active ? '#007bff' : '#eee'};
  color: ${props => props.active ? '#fff' : '#555'};
  padding: 5px 6px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
  &:hover {
    background: #007bff;
    color: #fff;
  }
`;

export default function TaskCard({ task, onUpdateTask, projectId }) {
  const [local, setLocal] = useState(task);
  useEffect(() => setLocal(task), [task]);

  const changeStatus = (newStatus) => {
    onUpdateTask(task._id, { status: newStatus });
  };

  return (
    <div className="task-card">  {/* ✅ replaced inline styles */}
      <h4>{local.title}</h4>
      <p>{local.description}</p>
      <p>
        <small>
          Assignee: {local.assignedTo ? (local.assignedTo.email || local.assignedTo) : '—'}
        </small>
      </p>

      <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
        <button onClick={() => changeStatus('todo')}>To Do</button>
        <button onClick={() => changeStatus('in-progress')}>In Progress</button>
        <button onClick={() => changeStatus('done')}>Done</button>
      </div>

      <div className="comment-box">  {/* ✅ wrapped comment section */}
        {task._id && (
          <CommentBox 
            taskId={task._id}
            projectId={task.projectId || projectId}
          />
        )}
      </div>
    </div>
  );
}



