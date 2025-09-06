// src/components/LoginForm.jsx
import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';

const LoginForm = () => {
  const { login } = useContext(AuthContext);
  const { values, handleChange } = useForm({ username: '', role: 'student' });

  const handleSubmit = (e) => {
    e.preventDefault();
    login(values.username, values.role);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-8 bg-white p-4 rounded shadow">
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={values.username}
        onChange={handleChange}
        className="w-full p-2 border mb-2 rounded"
        required
      />
      <select
        name="role"
        value={values.role}
        onChange={handleChange}
        className="w-full p-2 border mb-2 rounded"
      >
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
      </select>
      <button className="bg-blue-500 text-white px-4 py-2 w-full rounded">Login</button>
    </form>
  );
};

export default LoginForm;
