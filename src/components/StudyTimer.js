// src/components/StudyTimer.js
import React, { useState, useEffect } from 'react';

const StudyTimer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [totalHours, setTotalHours] = useState(0);

  // Load saved hours from browser storage when the component loads
  useEffect(() => {
    const savedHours = localStorage.getItem('eportal_total_hours');
    if (savedHours) {
      setTotalHours(parseFloat(savedHours));
    }
  }, []);

  // The timer logic
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const saveSession = () => {
    setIsActive(false);
    const currentSessionHours = seconds / 3600;
    const newTotal = totalHours + currentSessionHours;
    
    // Save to browser's local storage
    localStorage.setItem('eportal_total_hours', newTotal.toFixed(4));
    setTotalHours(newTotal);
    setSeconds(0);
    alert("Great job! Session saved.");
  };

  // Helper to make time look like 00:00:00
  const formatTime = (totalSeconds) => {
    const getHours = `0${Math.floor(totalSeconds / 3600)}`.slice(-2);
    const getMinutes = `0${Math.floor((totalSeconds % 3600) / 60)}`.slice(-2);
    const getSeconds = `0${totalSeconds % 60}`.slice(-2);
    return `${getHours}:${getMinutes}:${getSeconds}`;
  };

  // Basic styles directly in the component for simplicity
  const styles = {
    container: {
      padding: '20px',
      backgroundColor: '#f5f5f5',
      borderRadius: '10px',
      maxWidth: '300px',
      margin: '20px auto',
      textAlign: 'center',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
    },
    time: {
      fontSize: '2.5rem',
      fontFamily: 'monospace',
      margin: '10px 0',
      color: '#333'
    },
    button: {
      padding: '10px 20px',
      margin: '5px',
      fontSize: '1rem',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      color: 'white',
    }
  };

  return (
    <div style={styles.container}>
      <h2>🎓 Study Tracker</h2>
      <div style={styles.time}>
        {formatTime(seconds)}
      </div>
      <div>
        <button 
          onClick={toggleTimer} 
          style={{...styles.button, backgroundColor: isActive ? '#e74c3c' : '#2ecc71'}}>
          {isActive ? 'Pause' : 'Start Studying'}
        </button>
        <button 
          onClick={saveSession} 
          style={{...styles.button, backgroundColor: '#3498db'}}
          disabled={seconds === 0}>
          Save Session
        </button>
      </div>
      <p>Total Lifetime Hours: <strong>{totalHours.toFixed(2)}</strong></p>
    </div>
  );
};

export default StudyTimer;