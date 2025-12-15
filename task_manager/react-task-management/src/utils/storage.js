export const initStorage = () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem(
      'users',
      JSON.stringify([
        { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
        { id: 2, username: 'user1', password: 'user123', role: 'user' },
        { id: 3, username: 'user2', password: 'user123', role: 'user' }
      ])
    );
  }

  if (!localStorage.getItem('tasks')) {
    localStorage.setItem('tasks', JSON.stringify([]));
  }
};

export const getTasks = () => {
  const tasks = localStorage.getItem('tasks');
  return tasks ? JSON.parse(tasks) : [];
};

export const saveTasks = (tasks) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};
