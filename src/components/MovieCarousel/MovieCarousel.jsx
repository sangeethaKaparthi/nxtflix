import Slider from "react-slick";
import MovieCard from "../MovieCard/MovieCard";

import "./MovieCarousel.css";

const MovieCarousel = ({ title, movies, direction }) => {
  const settings = {
  dots: false,
  arrows: false,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 0,     // wait 2 seconds
  speed: 5000,
  cssEase: "linear",
  rtl: direction === "right",
  pauseOnHover: true,
  pauseOnFocus: true,
  slidesToShow: 10,
  slidesToScroll: 1,
  swipeToSlide: true,
  draggable: true,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 6,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 5,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
      },
    },
  ],
};



  return (
    <section className="carousel-section">

      <div className="carousel-container">

        <h2>{title}</h2>

        <Slider {...settings}>

          {movies.map(movie => (

            <MovieCard
              key={movie.id}
              movie={movie}
            />

          ))}

        </Slider>

      </div>

    </section>
  );
};

export default MovieCarousel;