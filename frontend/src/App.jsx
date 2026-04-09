import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import * as api from './api/taskApi';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  // Load tasks on mount
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const res = await api.fetchTasks();
        setTasks(res.data);
      } catch (err) {
        setError('Failed to load tasks. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  const handleAdd = async (title) => {
    const res = await api.createTask(title);
    setTasks(prev => [res.data, ...prev]);
  };

  const handleToggle = async (id, completed) => {
    const res = await api.updateTask(id, completed);
    setTasks(prev => prev.map(t => t.id === id ? res.data : t));
  };

  const handleDelete = async (id) => {
    await api.deleteTask(id);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const counts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Task Manager</h1>
        <p className="app__subtitle">{counts.active} task{counts.active !== 1 ? 's' : ''} remaining</p>
      </header>

      <main className="app__main">
        <TaskForm onAdd={handleAdd} />

        {error && (
          <div className="error-banner">
            {error}
            <button onClick={() => setError('')} className="error-banner__close">✕</button>
          </div>
        )}

        <div className="filter-bar">
          {['all', 'active', 'completed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`filter-btn ${filter === f ? 'filter-btn--active' : ''}`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
            </button>
          ))}
        </div>

        {loading ? (
          <p className="loading-state">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={tasks}
            onToggle={handleToggle}
            onDelete={handleDelete}
            filter={filter}
          />
        )}
      </main>
    </div>
  );
}
