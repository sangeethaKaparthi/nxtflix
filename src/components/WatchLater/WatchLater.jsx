import { Link } from "react-router-dom";

import Header from "../Header/Header";
import GridMovieCard from "../GridMovieCard/GridMovieCard";

import { useWatchLater } from "../../context/WatchLaterContext";

import "./WatchLater.css";

const WatchLater = () => {

  const { watchLater } = useWatchLater();

  return (
    <>
      <Header />

      <div className="watch-container">
        <h1 className="watch-container-heading">Watch Later</h1>
        {watchLater.length === 0 ? (
          <div className="empty-watch">
            <p>
              Your Watch Later list is empty.
            </p>
            <Link
              to="/"
              className="browse-btn"
            >
              Browse Movies
            </Link>

          </div>

        ) : (

          <div className="watch-grid">
            {watchLater.map(movie => (
              <GridMovieCard
                key={movie.id}
                movie={movie}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default WatchLater;