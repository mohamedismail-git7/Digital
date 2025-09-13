import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [greeting, setGreeting] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [overlayActive, setOverlayActive] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      setTime(
        `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
      );

      const options = { weekday: "long", year: "numeric", month: "short", day: "numeric" };
      setDate(now.toLocaleDateString(undefined, options));

      if (hours < 12) setGreeting("Good Morning!");
      else if (hours < 18) setGreeting("Good Afternoon!");
      else setGreeting("Good Evening!");
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleMode = () => {
    setOverlayActive(true);
    setTimeout(() => {
      setDarkMode(!darkMode);
      setOverlayActive(false);
    }, 500);
  };

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <div className="clock-container">
        <div className="clock">{time}</div>
        <div className="date">{date}</div>
        <div className="greeting">{greeting}</div>

        <div className="toggle-switch" onClick={toggleMode}>
          <div className={`slider ${darkMode ? "dark" : "light"}`}>
            {darkMode ? "Dark Mode" : "Light Mode"}
          </div>
        </div>
      </div>

      <div className={`overlay ${overlayActive ? "active" : ""}`}></div>
    </div>
  );
}

export default App;
