import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [results, setResults] = useState([]);

  useEffect(() => {
    const savedResults = JSON.parse(localStorage.getItem('examResults')) || [];
    setResults(savedResults);
  }, []);

  if (!user || user.role !== 'teacher') {
    return (
      <p className="text-center mt-6 text-red-500">
        Access denied. Only teachers can view this page.
      </p>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Teacher Dashboard</h2>
      {results.length === 0 ? (
        <p className="text-gray-500">No exam results available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 border">Student</th>
                <th className="py-2 px-4 border">Score</th>
                <th className="py-2 px-4 border">Total</th>
                <th className="py-2 px-4 border">Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {results.map((res, idx) => (
                <tr key={idx} className="text-center border-t">
                  <td className="py-2 px-4 border">{res.username}</td>
                  <td className="py-2 px-4 border">{res.score}</td>
                  <td className="py-2 px-4 border">{res.totalQuestions}</td>
                  <td className="py-2 px-4 border text-sm">
                    {new Date(res.submittedAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
