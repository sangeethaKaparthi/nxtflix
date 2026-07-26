import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { useWatchLater } from "../../context/WatchLaterContext";

import Header from "../Header/Header";

import "./MovieDetails.css";

const MovieDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [movie, setMovie] = useState(null);
    const {
        toggleWatchLater,
        isInWatchLater,
        } = useWatchLater();

    useEffect(() => {

        fetch("https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/30b12fdc-6241-4f6c-a871-21a21aff6216_Movie_data.json")
            .then(res => res.json())
            .then(data => {

                const movies = Array.isArray(data)
                    ? data
                    : data.movies;

                const selectedMovie = movies.find(
                    each => each.id === Number(id)
                );

                if (!selectedMovie) {
                    navigate("/not-found");
                    return;
                }

                setMovie(selectedMovie);

            });

    }, [id, navigate]);

    if (!movie) {
        return null;
    }
    const added = isInWatchLater(movie.id);

    return (

        <>
            <Header />

            <div
                className="movie-details"
                style={{
                    backgroundImage: `url(${movie.backdrop})`
                }}
            >

                <div className="overlay">

                    <div className="details-container">

                        <img
                            src={movie.poster}
                            alt={movie.title}
                            className="poster"
                        />

                        <div className="content">
                            <h1>{movie.title}</h1>

                            <div className="meta">

                                <span className="genre">
                                    {movie.genre}
                                </span>

                                <span>{movie.year}</span>

                                <span>{movie.duration}</span>

                                <span className="rating">
                                    <FaStar className="star-icon-movie-details" /> {movie.rating}
                                </span>
                            </div>
                            <p>
                                {movie.overview}
                            </p>
                            <div className="buttons-container">
                                <button
                                    onClick={() =>
                                        toggleWatchLater(movie)
                                        }
                                    className={added ? "watch-later-btn-added" : "watch-later-btn"}
                                    
                                >

                                    {isInWatchLater(movie.id)
                                        ? "✓ Added to Watch Later"
                                    : "+ Watch Later"}

                                </button>

                                <button
                                    onClick={() => navigate(-1)}
                                    className="go-back-button"
                                >
                                    Go Back
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>

    );

};

export default MovieDetails;