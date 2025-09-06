import React, { useEffect, useState } from 'react';

const Timer = ({ duration, onTimeout }) => {
  const [seconds, setSeconds] = useState(duration);

  useEffect(() => {
    if (seconds <= 0) {
      onTimeout();
      return;
    }

    const timer = setInterval(() => setSeconds((prev) => prev - 1), 1000);

    return () => clearInterval(timer);
  }, [seconds, onTimeout]);

  return (
    <div className="mb-4 text-right text-red-600 font-semibold">
      Time Left: {seconds}s
    </div>
  );
};

export default Timer;
