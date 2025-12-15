import React, { useState } from 'react';
import { v4 as uuid } from 'uuid';
import { getTasks, saveTasks } from '../utils/storage';

export default function TaskForm({ onAdd }) {
  const users = JSON.parse(localStorage.getItem('users')).filter(u => u.role === 'user');
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!title || !assignee) return;

    const tasks = getTasks();
    tasks.push({
      id: uuid(),
      title,
      assigneeId: Number(assignee),
      status: 'Pending'
    });

    saveTasks(tasks);
    setTitle('');
    setAssignee('');
    onAdd();
  };

  return (
    <form onSubmit={submit}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" />
      <select value={assignee} onChange={e => setAssignee(e.target.value)}>
        <option value="">Select User</option>
        {users.map(u => (
          <option key={u.id} value={u.id}>{u.username}</option>
        ))}
      </select>
      <button>Add Task</button>
    </form>
  );
}
