import React, { useState } from "react";
import axios from "axios";

function SearchBar({ setSearchResults }) {
  const [query, setQuery] = useState("");

  const API_KEY = "d309839510d43568b1fa40d2d69cb22a";

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === "") {
      setSearchResults([]);
      return;
    }

    const res = await axios.get(
      `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${value}`
    );

    setSearchResults(res.data.results);
  };

  return (
    <div className="search_bar">
      <input
        type="text"
        placeholder="Search movies or TV shows..."
        value={query}
        onChange={handleSearch}
      />
    </div>
  );
}

export default SearchBar;