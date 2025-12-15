import React from 'react';
import { useDrag } from 'react-dnd';

export default function TaskItem({ task }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'TASK',
    item: { id: task.id },
    collect: monitor => ({
      isDragging: monitor.isDragging()
    })
  }));

  return (
    <div ref={drag} className="task" style={{ opacity: isDragging ? 0.5 : 1 }}>
      {task.title} ({task.status})
    </div>
  );
}
