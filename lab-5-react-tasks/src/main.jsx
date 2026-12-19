import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const STORAGE_KEY = 'frontend-lab-5-tasks';

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch {
    return [];
  }
}

function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="new-task">Название задачи</label>
      <input id="new-task" value={title} onChange={(event) => setTitle(event.target.value)} />
      <button type="submit">Добавить</button>
    </form>
  );
}

function Filter({ showCompleted, showActive, onChange }) {
  return (
    <fieldset>
      <legend>Фильтр</legend>
      <label><input type="checkbox" checked={showCompleted} onChange={(event) => onChange('completed', event.target.checked)} /> Показать выполненные задачи</label>
      <label><input type="checkbox" checked={showActive} onChange={(event) => onChange('active', event.target.checked)} /> Показать невыполненные задачи</label>
    </fieldset>
  );
}

function Task({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  function saveTitle(event) {
    event.preventDefault();
    if (title.trim()) onEdit(task.id, title.trim());
    setIsEditing(false);
  }

  return (
    <li className={task.completed ? 'task--completed' : ''}>
      <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} aria-label={`Выполнено: ${task.title}`} />
      {isEditing ? (
        <form onSubmit={saveTitle}>
          <input value={title} onChange={(event) => setTitle(event.target.value)} aria-label="Новое название задачи" />
          <button type="submit">Сохранить</button>
        </form>
      ) : (
        <span>{task.title}</span>
      )}
      {!isEditing && <button type="button" onClick={() => setIsEditing(true)}>Изменить</button>}
      <button type="button" onClick={() => onDelete(task.id)}>Удалить</button>
    </li>
  );
}

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  return (
    <ul>
      {tasks.map((task) => <Task key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />)}
    </ul>
  );
}

function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filters, setFilters] = useState({ completed: true, active: true });

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)), [tasks]);

  const visibleTasks = tasks.filter((task) => task.completed ? filters.completed : filters.active);

  function addTask(title) {
    setTasks((current) => [...current, { id: Date.now(), title, completed: false }]);
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function editTask(id, title) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, title } : task));
  }

  return (
    <main>
      <h1>Список задач</h1>
      <AddTaskForm onAdd={addTask} />
      <Filter
        showCompleted={filters.completed}
        showActive={filters.active}
        onChange={(type, value) => setFilters((current) => ({ ...current, [type]: value }))}
      />
      <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
