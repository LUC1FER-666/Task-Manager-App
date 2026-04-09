import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onDelete, filter }) {
  const filtered = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  if (filtered.length === 0) {
    return <p className="empty-state">No tasks here. Add one above!</p>;
  }

  return (
    <ul className="task-list">
      {filtered.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
