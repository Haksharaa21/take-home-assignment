import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    async function getMovies() {
      const response = await fetch("/api/movies");
      const payload = await response.json();
      setMovies(payload.data);
    }

    getMovies();
  }, []);

  // Movie Details Page
  if (selectedMovie) {
    return (
      <div className="container">
        <button onClick={() => setSelectedMovie(null)}>
          Back
        </button>

        <h1>{selectedMovie.title}</h1>

        {Object.entries(selectedMovie).map(([key, value]) => (
          <p key={key}>
            <strong>{key}:</strong>{" "}
            {key === "release_date"
              ? new Date(value).toLocaleDateString()
              : key === "runtime"
               ? `${value} minutes`
               : JSON.stringify(value)}
          </p>
        ))}
      </div>
    );
  }

  // Movie List Page
  return (
    <div className="container">
      <h1>Movies</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => setSelectedMovie(movie)}
          >
            <h3>{movie.title}</h3>
            <p>{movie.tagline}</p>
            <p>⭐ {movie.vote_average}/10</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
