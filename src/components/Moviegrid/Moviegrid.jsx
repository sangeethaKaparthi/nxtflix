import "./Moviegrid.css"

import GridMovieCard from "../GridMovieCard/GridMovieCard";


const MovieGrid = ({ movies }) => {
  return (
    <div className="movie-grid">

      {movies.map((movie) => (

        <GridMovieCard
          key={movie.id}
          movie={movie}
        />

      ))}

    </div>
  );
};

export default MovieGrid;