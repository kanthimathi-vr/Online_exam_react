// src/pages/Exam.jsx
import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import QuestionList from '../components/QuestionList';

const Exam = () => {
  const { user } = useContext(AuthContext);

  if (!user || user.role !== 'student') {
    return <p className="text-center text-red-500">Only students can take the exam.</p>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold p-4">Welcome to the Exam, {user.username}</h2>
      <QuestionList />
    </div>
  );
};

export default Exam;
