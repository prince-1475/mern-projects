
import { useEffect, useState } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="clock">
      <h2>Digital Clock</h2>

      <h1>
        {time.toLocaleTimeString()}
      </h1>

      <p>
        {time.toDateString()}
      </p>
    </div>
  );
}

export default DigitalClock;
