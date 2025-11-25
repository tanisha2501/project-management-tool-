import React, { useEffect, useState } from 'react';
import API from '../api';
import io from 'socket.io-client';
const socket = io('http://localhost:5000');

export default function CommentBox({ taskId, projectId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
let user = null;
try {
  user = JSON.parse(localStorage.getItem('user'));
} catch (err) {
  console.warn("⚠️ Invalid user data in localStorage:", err);
  user = null;
}
 // 👈 current logged-in user

  useEffect(() => {
    const load = async () => {
    console.log("💬 CommentBox loaded for:", taskId, "Project:", projectId);

     const res = await API.get(`/comments/${taskId}`);
      setComments(res.data);
    };
    load();

    socket.emit('joinProject', projectId || 'global');

   socket.on('newComment', (c) => {
  if (String(c.task) === String(taskId)) {
    setComments((prev) => {
      const exists = prev.some(x => x._id === c._id);
      return exists ? prev : [...prev, c];
    });
  }
});


    return () => {
      socket.off('newComment');
      socket.emit('leaveProject', projectId || 'global');
    };
  }, [taskId, projectId]);

const post = async () => {
  if (!text.trim()) return;

  const body = {
    text,
    taskId,
    projectId,
    author: user?._id,
  };

  // Only send to backend; don't manually add locally
  await API.post('/comments', body);
  setText('');
};
;
console.log("💬 CommentBox loaded for task:", taskId);

  return (
    <div style={{ marginTop: 8, borderTop: '1px solid #ddd', paddingTop: 6 }}>
      <h5>Comments</h5>
      <div style={{ maxHeight: 120, overflowY: 'auto', marginBottom: 6 }}>
        {comments.map((c) => (
          <div key={c._id || c.id}>
            <small>
              <b>{c.author?.email || 'Anonymous'}</b>: {c.text}
            </small>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 6 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
          style={{ flex: 1 }}
        />
        <button onClick={post}>Send</button>
      </div>
    </div>
  );
}

