import React, { useEffect, useState } from "react";
import axios from "axios";

const base_url = "https://image.tmdb.org/t/p/original/";

function MovieRow({ title, fetchUrl, movies: searchMovies, isSearch }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (isSearch) {
      setMovies(searchMovies || []);
      return;
    }

    async function fetchData() {
      try {
        const request = await axios.get(
          `https://api.themoviedb.org/3${fetchUrl}`
        );
        setMovies(request.data.results || []);
      } catch (err) {
        console.log("Fetch error:", err);
      }
    }

    fetchData();
  }, [fetchUrl, searchMovies, isSearch]);

  // 🎬 TRAILER FUNCTION
  const handleClick = async (movie) => {
    const mediaType = movie.media_type
      ? movie.media_type
      : movie.first_air_date
      ? "tv"
      : "movie";

    const movieName = movie.title || movie.name || movie.original_name;

    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/${mediaType}/${movie.id}/videos?api_key=d309839510d43568b1fa40d2d69cb22a`
      );

      const videos = res.data.results;

      let trailer = videos.find(
        (vid) =>
          vid.type === "Trailer" &&
          vid.site === "YouTube" &&
          vid.official === true
      );

      // ⭐ fallback to any trailer
      if (!trailer) {
        trailer = videos.find(
          (vid) => vid.type === "Trailer" && vid.site === "YouTube"
        );
      }

      if (trailer) {
        window.open(
          `https://www.youtube.com/watch?v=${trailer.key}`,
          "_blank"
        );
      } else {
        // ⭐ FINAL FALLBACK → YouTube search
        window.open(
          `https://www.youtube.com/results?search_query=${encodeURIComponent(
            movieName + " official trailer"
          )}`,
          "_blank"
        );
      }
    } catch (error) {
      // ⭐ ERROR FALLBACK → YouTube search
      window.open(
        `https://www.youtube.com/results?search_query=${encodeURIComponent(
          movieName + " official trailer"
        )}`,
        "_blank"
      );
    }
  };

  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="row_posters">
        {movies.map(
          (movie) =>
            movie.poster_path && (
              <img
                key={movie.id}
                className="row_poster"
                src={`${base_url}${movie.poster_path}`}
                alt={movie.title || movie.name}
                onClick={() => handleClick(movie)}
              />
            )
        )}
      </div>
    </div>
  );
}

export default MovieRow;