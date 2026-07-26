import { Link } from "react-router-dom";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <Link to={`/movies/${movie.id}`}>
      <img
        src={movie.poster}
        alt={movie.title}
        className="movie-image"
      />
      </Link>

      <div className="movie-overlay">
        <h4>{movie.title}</h4>

        <p>
          {movie.genre} • {movie.rating}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;