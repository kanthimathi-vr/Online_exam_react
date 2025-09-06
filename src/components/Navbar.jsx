// src/components/Navbar.jsx
import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Online Exam System</h1>
      {user && (
        <div className="flex items-center gap-4">
          <span>{user.username} ({user.role})</span>
          <button onClick={logout} className="bg-red-500 px-2 py-1 rounded">Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
