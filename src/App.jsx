import cities from "./cities.json";
import React, { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const inputRef = useRef(null);

  const checkInputHandler = (event) => {
    const value = event.target.value;
    setSearch(value);

    if (!value.trim()) {
      setSuggestion("");
      return;
    }

    const match = cities.find((city) =>
      city.toLowerCase().startsWith(value.toLowerCase())
    );

    setSuggestion(match || "");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && suggestion) {
      event.preventDefault();
      setSearch(suggestion);
      setSuggestion("");
    }
  };

  useEffect(() => {
    if (
      suggestion &&
      search &&
      suggestion.toLowerCase().startsWith(search.toLowerCase()) &&
      suggestion.toLowerCase() !== search.toLowerCase()
    ) {
      setSearch(suggestion);

      setTimeout(() => {
        inputRef.current.setSelectionRange(search.length, suggestion.length);
      }, 0);
    }
  }, [suggestion]);

  return (
    <div className="app-container">
      <div className="input-wrapper">
        <input
          ref={inputRef}
          type="text"
          className="city-input"
          value={search}
          onChange={checkInputHandler}
          onKeyDown={handleKeyDown}
           placeholder={suggestion ? `💡 پیشنهاد: ${suggestion}` : "شهر مورد نظر را تایپ کنید..."}
        />
      </div>
    </div>
  );
}

export default App;
