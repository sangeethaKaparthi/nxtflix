import { useEffect, useState } from "react";

import Header from "../Header/Header";
import Hero from "../Hero/Hero";
import MovieCarousel from "../MovieCarousel/MovieCarousel";
import GenreTabs from "../GenreTabs/GenreTabs";
import MovieGrid from "../Moviegrid/Moviegrid";

const Dashboard = () => {

  const [movies, setMovies] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");

  const filteredMovies =
  selectedGenre === "All"
    ? movies
    : movies.filter(
        (movie) => movie.genre === selectedGenre
      );

  useEffect(() => {

    fetch(
      "https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/30b12fdc-6241-4f6c-a871-21a21aff6216_Movie_data.json"
    )
      .then((response) => response.json())
      .then((data) => {

        if (Array.isArray(data)) {
          setMovies(data);
        } else {
          setMovies(data.movies);
        }

      });

  }, []);
  console.log(movies)

  const trendingMovies = [...movies]
    .sort((a, b) => Number(b.rating) - Number(a.rating))
    .slice(0, 16);

  const freshMovies = movies
    .filter(movie => movie.year >= 2015)
    .slice(0, 16);

  return (
    <>
      <Header />

      <Hero />

      <MovieCarousel
        title="Trending Now"
        movies={trendingMovies}
        direction="left"
      />

      <MovieCarousel
        title="Fresh Releases"
        movies={freshMovies}
        direction="right"
      />

      <GenreTabs
        selectedGenre={selectedGenre}
        setSelectedGenre={setSelectedGenre}
      />

    <MovieGrid movies={filteredMovies} />
    </>
  );
};

export default Dashboard;