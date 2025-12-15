import React, { useState } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import UserCard from './UserCard';

export default function AdminDashboard() {
  const users = JSON.parse(localStorage.getItem('users')).filter(u => u.role === 'user');
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>
      <TaskForm onAdd={() => setRefresh(!refresh)} />

      <div className="flex">
        <TaskList refresh={refresh} />
        <div>
          {users.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </div>
    </div>
  );
}
