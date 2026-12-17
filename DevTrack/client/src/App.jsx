import React, { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api';
export default function App() {
  const [token, setToken] = useState(localStorage.getItem('devtrack_token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('devtrack_user') || 'null'));
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState({ title: '', description: '' });
  const [message, setMessage] = useState('');

  async function request(path, options = {}) {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Request failed');
    return data;
  }

  async function loadTasks() {
    try { setTasks(await request('/tasks')); }
    catch (error) { setMessage(error.message); }
  }
  useEffect(() => { if (token) loadTasks(); }, [token]);

  async function authenticate(event) {
    event.preventDefault(); setMessage('');
    try {
      const data = await request(`/auth/${mode}`, { method: 'POST', body: JSON.stringify(form) });
      if (mode === 'register') { setMessage('Account created. Please log in.'); setMode('login'); return; }
      localStorage.setItem('devtrack_token', data.token);
      localStorage.setItem('devtrack_user', JSON.stringify(data.user));
      setToken(data.token); setUser(data.user);
    } catch (error) { setMessage(error.message); }
  }

  async function createTask(event) {
    event.preventDefault(); setMessage('');
    try { await request('/tasks', { method: 'POST', body: JSON.stringify(task) }); setTask({ title: '', description: '' }); loadTasks(); }
    catch (error) { setMessage(error.message); }
  }
  async function updateStatus(item, status) {
    try { await request(`/tasks/${item._id}`, { method: 'PUT', body: JSON.stringify({ status }) }); loadTasks(); }
    catch (error) { setMessage(error.message); }
  }
  async function deleteTask(id) {
    try { await request(`/tasks/${id}`, { method: 'DELETE' }); loadTasks(); }
    catch (error) { setMessage(error.message); }
  }
  function logout() {
    localStorage.removeItem('devtrack_token'); localStorage.removeItem('devtrack_user');
    setToken(''); setUser(null); setTasks([]);
  }

  if (!token) return <main className="auth-wrap"><section className="auth-card">
    <div className="brand-mark">D</div><p className="eyebrow">WORK SMARTER</p><h1>DevTrack</h1>
    <p className="muted">A simple workspace to organize your team's work.</p>
    <form onSubmit={authenticate}>
      {mode === 'register' && <input placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />}
      <input type="email" placeholder="Email address" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
      <input type="password" placeholder="Password (minimum 6 characters)" minLength="6" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
      <button>{mode === 'login' ? 'Sign in' : 'Create account'}</button>
    </form>
    <p className="switch">{mode === 'login' ? 'New to DevTrack?' : 'Already registered?'} <button className="link" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>{mode === 'login' ? 'Create account' : 'Sign in'}</button></p>
    {message && <p className="notice">{message}</p>}
  </section></main>;

  const counts = ['To Do', 'In Progress', 'Done'].map(status => ({ status, count: tasks.filter(t => t.status === status).length }));
  return <main className="shell">
    <header><div className="brand"><span className="brand-mark small">D</span><strong>DevTrack</strong></div><div className="profile"><span>Hi, {user?.name || 'there'}</span><button className="secondary" onClick={logout}>Log out</button></div></header>
    <section className="welcome"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Project overview</h1><p className="muted">Keep tasks moving, one step at a time.</p></div><div className="total">{tasks.length}<small>Total tasks</small></div></section>
    <section className="stats">{counts.map(c => <article className="stat" key={c.status}><span>{c.status}</span><strong>{c.count}</strong></article>)}</section>
    <section className="content">
      <form className="task-form" onSubmit={createTask}><h2>Create a task</h2><input placeholder="Task title" value={task.title} onChange={e => setTask({ ...task, title: e.target.value })} required maxLength="100" /><textarea placeholder="Description (optional)" value={task.description} onChange={e => setTask({ ...task, description: e.target.value })} maxLength="500" /><button>Add task</button></form>
      <div className="task-list"><div className="list-heading"><h2>Your tasks</h2><button className="secondary" onClick={loadTasks}>Refresh</button></div>
        {tasks.length === 0 ? <p className="empty">No tasks yet. Create your first task.</p> : tasks.map(item => <article className="task" key={item._id}>
          <div className="task-info"><strong>{item.title}</strong><p>{item.description || 'No description added.'}</p><small>{new Date(item.createdAt).toLocaleDateString()}</small></div>
          <div className="task-actions"><select value={item.status} onChange={e => updateStatus(item, e.target.value)}><option>To Do</option><option>In Progress</option><option>Done</option></select><button className="delete" onClick={() => deleteTask(item._id)}>Delete</button></div>
        </article>)}
      </div>
    </section>
    {message && <p className="notice">{message}</p>}
    <footer>DevTrack · React + Node.js + Express + MongoDB</footer>
  </main>;
}
