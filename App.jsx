
import React from "react";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import MovieRow from "./components/MovieRow";

import movies from "./data/movies";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <Banner />

      <div className="movie-container">
        <MovieRow
          title="Trending Now"
          movies={movies}
        />

        <MovieRow
          title="Popular on Netflix"
          movies={[...movies].reverse()}
        />

        <MovieRow
          title="Top Rated Movies"
          movies={movies}
        />
      </div>
    </div>
  );
}

export default App;
