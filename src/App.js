import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import MovieRow from "./components/MovieRow";
import SearchBar from "./components/SearchBar";
import requests from "./requests";

function App() {
  const [searchResults, setSearchResults] = useState([]);

  return (
    <div className="app">
      <Navbar />

      {/* 🔍 SEARCH BAR */}
      <SearchBar setSearchResults={setSearchResults} />

      <Banner />

      {/* ⭐ SHOW SEARCH RESULTS */}
      {searchResults.length > 0 && (
        <MovieRow
          title="Search Results"
          movies={searchResults}
          isSearch
        />
      )}

      {/* 🎬 NORMAL ROWS */}
      <MovieRow title="Trending Now" fetchUrl={requests.fetchTrending} />
      <MovieRow title="Recent Releases" fetchUrl={requests.fetchRecent} />
      <MovieRow title="Top Rated" fetchUrl={requests.fetchTopRated} />
    </div>
  );
}

export default App;