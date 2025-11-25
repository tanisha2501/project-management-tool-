import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";
import CommentBox from "../components/CommentBox";

const TaskDetails = () => {
  const { id } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    const fetchTask = async () => {
      const res = await API.get(`/tasks/${id}`);
      setTask(res.data);
    };
    fetchTask();
  }, [id]);

  if (!task) return <p>Loading...</p>;

  return (
    <div>
      <Link to={`/project/${task.projectId}`}>← Back to Project</Link>
      <h2>{task.title}</h2>
      <p>Status: {task.status}</p>
      <p>Description: {task.description}</p>

      {task._id && (
        <CommentBox 
          taskId={task._id} 
          projectId={task.projectId} 
        />
      )}
    </div>
  );
};

export default TaskDetails;

