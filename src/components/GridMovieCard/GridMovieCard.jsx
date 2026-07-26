
import { Link } from "react-router-dom";
import { FaStar, FaPlay } from "react-icons/fa";
import "./GridMovieCard.css";

const GridMovieCard = ({ movie }) => {
  return (
    <div className="grid-card">
        <Link to={`/movies/${movie.id}`} className="movie-link">
        <div className="image-container">
      <img
        src={movie.poster}
        alt={movie.title}
        className="grid-image"
      />

      <div className="image-overlay"></div>

      {/* Play Button */}
        <div className="play-button">
          <FaPlay className="play-icon" />
        </div>
        </div>
      </Link>

      {/* Rating Badge */}
      <div className="rating-badge">
        <FaStar className="star-icon" />
        <span className="rating-text">{movie.rating}</span>
      </div>

      {/* Bottom Overlay */}
      <div className="grid-overlay">
        <h4>{movie.title}</h4>

        <p>
          {movie.genre} • {movie.year} • {movie.duration}
        </p>
      </div>
    </div>
  );
};

export default GridMovieCard;