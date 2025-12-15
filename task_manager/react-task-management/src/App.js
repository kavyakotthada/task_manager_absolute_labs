import React, { useContext } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

import { AuthProvider, AuthContext } from './contexts/AuthContext';
import LoginForm from './components/LoginForm';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';

const Main = () => {
  const { user } = useContext(AuthContext);
  if (!user) return <LoginForm />;
  return user.role === 'admin' ? <AdminDashboard /> : <UserDashboard />;
};

export default function App() {
  return (
    <AuthProvider>
      <DndProvider backend={HTML5Backend}>
        <Main />
      </DndProvider>
    </AuthProvider>
  );
}
