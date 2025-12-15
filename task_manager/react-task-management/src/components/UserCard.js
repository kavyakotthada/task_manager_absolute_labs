import { useDrop } from 'react-dnd';
import { getTasks, saveTasks } from '../utils/storage';

export default function UserCard({ user }) {
  const [, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (item) => {
      const tasks = getTasks();
      const updated = tasks.map(t =>
        t.id === item.id ? { ...t, assigneeId: user.id } : t
      );
      saveTasks(updated);
    }
  }));

  return (
    <div ref={drop} className="user-card">
      {user.username}
    </div>
  );
}
