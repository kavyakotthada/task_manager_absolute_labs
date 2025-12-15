import React from 'react';
import TaskItem from './TaskItem';
import { getTasks } from '../utils/storage';

export default function TaskList() {
  const tasks = getTasks();
  return (
    <div>
      <h3>Tasks</h3>
      {tasks.map(t => <TaskItem key={t.id} task={t} />)}
    </div>
  );
}
