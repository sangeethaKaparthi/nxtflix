import "./GenreTabs.css";

const genres = [
  "All",
  "Action",
  "Drama",
  "Comedy",
  "Thriller",
  "Sci-Fi",
  "Romance",
  "Horror",
  "Fantasy",
];

const GenreTabs = ({ selectedGenre, setSelectedGenre }) => {
  return (
    <div className="genre-tabs">
      {genres.map((genre) => (
        <button
          key={genre}
          className={
            selectedGenre === genre
              ? "genre-btn active"
              : "genre-btn"
          }
          onClick={() => setSelectedGenre(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default GenreTabs;