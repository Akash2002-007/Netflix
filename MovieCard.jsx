
import React from "react";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} />
      <div className="movie-overlay">
        <h3>{movie.title}</h3>
        <p>▶ Play Now</p>
      </div>
    </div>
  );
}

export default MovieCard;
