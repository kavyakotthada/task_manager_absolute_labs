import React, { useContext, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { getTasks, saveTasks } from '../utils/storage';

export default function UserDashboard() {
  const { user } = useContext(AuthContext);
  const [refresh, setRefresh] = useState(false);

  const tasks = getTasks().filter(t => t.assigneeId === user.id);

  const complete = (id) => {
    const updated = getTasks().map(t =>
      t.id === id ? { ...t, status: 'Completed' } : t
    );
    saveTasks(updated);
    setRefresh(!refresh);
  };

  return (
    <div className="dashboard">
      <h2>My Tasks</h2>
      {tasks.map(t => (
        <div key={t.id} className="user-task">
          <span className={t.status === 'Completed' ? 'completed' : ''}>
            {t.title}
          </span>
          {t.status !== 'Completed' && (
            <button onClick={() => complete(t.id)}>Done</button>
          )}
        </div>
      ))}
    </div>
  );
}
