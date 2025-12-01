// App.jsx
import React, { useState } from 'react';
import TaskForm from './TaskForm';
import useTasks from './useTasks';
import { ThemeProvider, useTheme } from './ThemeContext';

function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button onClick={toggleTheme}>
      Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
    </button>
  );
}

function App() {
  const { tasks, addTask, deleteTask, updateTask, toggleTaskCompletion } = useTasks();
  const [editingTask, setEditingTask] = useState(null);

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleUpdate = (updatedTask) => {
    updateTask(editingTask.id, updatedTask);
    setEditingTask(null);
  };

  return (
    <ThemeProvider>
      <ThemeToggleButton />
      {editingTask ? (
        <TaskForm onAddTask={handleUpdate} initialTask={editingTask} />
      ) : (
        <TaskForm onAddTask={addTask} />
      )}

      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTaskCompletion(task.id)}
            />
            <strong>{task.title}</strong> - {task.priority}
            <p>{task.description}</p>
            <button onClick={() => handleEdit(task)}>Edit</button>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </ThemeProvider>
  );
}

export default App;
