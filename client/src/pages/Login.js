import React, { useState } from 'react';
import API from '../api';
import { Link, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../styles/Auth.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      toast.success('🎉 Welcome back!');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      toast.error('❌ Invalid credentials!');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>👋 Welcome Back!</h1>
        <p className="subtitle">Login to continue your project journey</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button type="submit" className="btn-primary">Login</button>
        </form>

        <p className="bottom-text">
          Don’t have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

