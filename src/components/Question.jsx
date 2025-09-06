import React from 'react';

const Question = ({ question, answer, onAnswerChange }) => {
  return (
    <div className="mb-6 border p-4 rounded shadow">
      <h3 className="font-semibold mb-2">{question.question}</h3>
      {question.options.map((opt, idx) => (
        <label key={idx} className="block mb-1">
          <input
            type="radio"
            name={`q-${question.id}`}
            value={opt}
            checked={answer === opt}
            onChange={() => onAnswerChange(question.id, opt)}
            className="mr-2"
          />
          {opt}
        </label>
      ))}
    </div>
  );
};

export default Question;
