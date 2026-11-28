import { useState, useRef } from 'react';
import './App.css';

function App() {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  function startTimer() {
    // Prevent multiple intervals
    if (timerRef.current !== null) return;

    timerRef.current = setInterval(() => {
      setTime(time => time + 1);
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerRef.current); // stop startinterval
    timerRef.current = null;
  }

  function resetTimer() {
    stopTimer();
    setTime(0);
  }

  return (
    <div className="stopwatch-card">
      <h1 className="stopwatch-title">Stopwatch</h1>
      <h1 className="stopwatch-display">{time} seconds</h1>
      <div className="stopwatch-controls">
        <button className="btn btn-start" onClick={startTimer}>Start</button>
        <button className="btn btn-stop" onClick={stopTimer}>Stop</button>
        <button className="btn btn-reset" onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
}

export default App;