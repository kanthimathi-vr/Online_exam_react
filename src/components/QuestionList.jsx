import React, { useEffect, useState } from 'react';
import Question from './Question';
import Timer from './Timer';

const QuestionList = () => {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch questions from JSON file in /public/data/questions.json
  useEffect(() => {
    fetch('/data/questions.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load questions');
        return res.json();
      })
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching questions:', err);
        setLoading(false);
      });
  }, []);

  // Handle answer selection
  const handleAnswerChange = (questionId, selectedOption) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: selectedOption,
    }));
  };

  // Handle timer end
  const handleTimeout = () => {
    alert("Time's up! Submitting exam...");
    handleSubmit();
  };

const handleSubmit = () => {
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correct
  ).length;

  setScore(correctCount);

  // Get current user from localStorage or context
  const user = JSON.parse(localStorage.getItem('currentUser')); // you may also use AuthContext

  const result = {
    username: user?.username || 'Unknown',
    score: correctCount,
    totalQuestions: questions.length,
    submittedAt: new Date().toISOString(),
    answers,
  };

  // Save to existing results
  const existingResults = JSON.parse(localStorage.getItem('examResults')) || [];
  localStorage.setItem('examResults', JSON.stringify([...existingResults, result]));

  console.log('Result saved:', result);
};


  // Auto-save answers to localStorage every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      localStorage.setItem('examAnswers', JSON.stringify(answers));
      console.log('Answers auto-saved.');
    }, 30000);

    return () => clearInterval(interval);
  }, [answers]);

  if (loading) {
    return <p className="text-center mt-6 text-gray-600">Loading questions...</p>;
  }

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <Timer duration={300} onTimeout={handleTimeout} />

      {questions.map((q) => (
        <Question
          key={q.id}
          question={q}
          answer={answers[q.id]}
          onAnswerChange={handleAnswerChange}
        />
      ))}

      <button
        onClick={handleSubmit}
        className="mt-4 bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
      >
        Submit Exam
      </button>

      {score !== null && (
        <div className="mt-4 text-xl font-bold text-blue-600">
          Your Score: {score} / {questions.length}
        </div>
      )}
    </div>
  );
};

export default QuestionList;
