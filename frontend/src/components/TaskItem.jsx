import { useState } from 'react';

export default function TaskItem({ task, onToggle, onDelete }) {
  const [toggling, setToggling] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleToggle = async () => {
    setToggling(true);
    try {
      await onToggle(task.id, !task.completed);
    } finally {
      setToggling(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(task.id);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'task-item--done' : ''}`}>
      <label className="task-item__check-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          disabled={toggling || deleting}
          className="task-item__checkbox"
        />
        <span className="task-item__title">{task.title}</span>
      </label>
      <span className="task-item__date">
        {new Date(task.createdAt).toLocaleDateString()}
      </span>
      <button
        onClick={handleDelete}
        disabled={deleting || toggling}
        className="btn btn--danger"
        aria-label={`Delete task: ${task.title}`}
      >
        {deleting ? '...' : 'Delete'}
      </button>
    </li>
  );
}
