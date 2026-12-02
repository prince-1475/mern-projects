import { useState,useRef } from 'react';

function Stopwatch() {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [laps, setLaps] = useState([]);

    const intervalRef = useRef(null);
    const handleStart = () => {
        if (isRunning) return;;

        setIsRunning(true);

        intervalRef.current = setInterval(() => {
            setTime((prevTime) => prevTime + 10)
        }, 10);
    };

    const handlePause = () => { 
        clearInterval(intervalRef.current);
        setIsRunning(false);
    }
    const handleReset = () => {
        clearInterval(intervalRef.current);

        setTime(0);
        setIsRunning(false);
        setLaps([]);
    };

    const handleLap = () => {
        if (!isRunning) return;
        setLaps((prevLaps) => [...prevLaps, time]);
    };
    const formatTime = (milliseconds) => {
        const minutes = Math.floor(milliseconds / 60000);

        const seconds = Math.floor((milliseconds % 60000) / 1000);

        const centiseconds = Math.floor((milliseconds % 1000) / 10);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
    };

     return (
    <div className="stopwatch">
      <h2>Stopwatch</h2>

      <h1>{formatTime(time)}</h1>

      <button onClick={handleStart} disabled={isRunning}>
        Start
      </button>

      <button onClick={handlePause} disabled={!isRunning}>
        Pause
      </button>

      <button onClick={handleLap} disabled={!isRunning}>
        Lap
      </button>

      <button onClick={handleReset}>
        Reset
      </button>

      <h3>Lap Records</h3>

      {laps.map((lap, index) => (
        <p key={index}>
          Lap {index + 1}: {formatTime(lap)}
        </p>
      ))}
    </div>
  );
}

export default Stopwatch;