// src/App.jsx
import React, { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import LoginForm from './components/LoginForm';
import Exam from './pages/Exam';
import Dashboard from './pages/Dashboard';

function AppContent() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <LoginForm />;
  }

  return user.role === 'student' ? <Exam /> : <Dashboard />;
}

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <AppContent />
    </AuthProvider>
  );
}

export default App;
