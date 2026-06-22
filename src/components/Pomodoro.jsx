import React, { useState, useEffect } from 'react';

export default function Pomodoro() {
  const timer = 1500; 
  
  const [secondsLeft, setSecondsLeft] = useState(timer);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timerId = null;

    if (isRunning && secondsLeft > 0) {
      timerId = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } 
    else if (secondsLeft === 0) {
      setIsRunning(false);
      alert("Session finished! Take a break.");
    }

    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isRunning, secondsLeft]); 

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif', marginTop: '40px' }}>
      <h1>Pomodoro Timer</h1>
      <div style={{ fontSize: '4rem', fontWeight: 'bold', margin: '20px 0' }}>
        {formatTime(secondsLeft)}
      </div>
      
      <div>
        <button 
          onClick={() => setIsRunning(!isRunning)} 
          style={{ padding: '10px 20px', fontSize: '1rem', marginRight: '10px' }}
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        
        <button 
          onClick={() => { setIsRunning(false); setSecondsLeft(timer); }}
          style={{ padding: '10px 20px', fontSize: '1rem' }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}