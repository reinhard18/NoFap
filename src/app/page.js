"use client";

import { useEffect, useState } from "react";
import { getStreakStart, resetStreak, setStreakStart } from "../lib/storage";

export default function Home() {
  const [hasMounted, setHasMounted] = useState(false);
  const [timePassed, setTimePassed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [dateInput, setDateInput] = useState("");

  const formatDatePicker = (date) => {
    if (!date) return "";
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  useEffect(() => {
    setHasMounted(true);
    const startDate = getStreakStart();

    if (startDate) {
      setDateInput(formatDatePicker(startDate));
    }

    const calculateTime = () => {
      const currentStart = getStreakStart();
      if (!currentStart) return;

      const now = new Date();
      let diff = now.getTime() - currentStart.getTime();

      if (diff < 0) {
        setTimePassed({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const seconds = Math.floor((diff / 1000) % 60);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));

      setTimePassed({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleReset = () => {
    if (confirm("Are you sure you want to reset your streak to now? This action cannot be undone.")) {
      const newStart = resetStreak();
      setDateInput(formatDatePicker(newStart));
    }
  };

  const handleDateChange = (e) => {
    const newVal = e.target.value;
    setDateInput(newVal);
    if (newVal) {
      const newDate = new Date(newVal);
      setStreakStart(newDate);
    }
  };

  const pad = (num) => num.toString().padStart(2, "0");

  if (!hasMounted) {
    return (
      <>
        <h1>Stay Strong.</h1>
        <p className="subtitle">Your streak is your strength. Keep pushing forward.</p>
        <div className="counter-card loading">
          <div className="time-unit">
            <div className="time-value">--</div>
            <div className="time-label">Days</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <h1>Stay Strong.</h1>
      <p className="subtitle">Your streak is your strength. Keep pushing forward.</p>

      <div className="counter-card">
        <div className="time-unit">
          <div className="time-value">{pad(timePassed.days)}</div>
          <div className="time-label">Days</div>
        </div>
        <div className="time-unit">
          <div className="time-value">{pad(timePassed.hours)}</div>
          <div className="time-label">Hours</div>
        </div>
        <div className="time-unit">
          <div className="time-value">{pad(timePassed.minutes)}</div>
          <div className="time-label">Minutes</div>
        </div>
        <div className="time-unit">
          <div className="time-value">{pad(timePassed.seconds)}</div>
          <div className="time-label">Seconds</div>
        </div>
      </div>

      <div className="controls">
        <button className="btn btn-reset" onClick={handleReset}>
          Reset Streak
        </button>

        <div className="date-picker-container">
          <label htmlFor="streak-start">Or set custom start time:</label>
          <input
            type="datetime-local"
            id="streak-start"
            className="date-input"
            value={dateInput}
            onChange={handleDateChange}
            max={formatDatePicker(new Date())}
          />
        </div>
      </div>
    </>
  );
}
