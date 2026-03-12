import { useState } from "react";

/**
 * SearchBar — city search input
 */
export default function SearchBar({ onSearch, currentCity }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput("");
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          type="text"
          placeholder={`Search city... (current: ${currentCity})`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="search-btn" type="submit">Go</button>
      </div>
    </form>
  );
}
