import MovieCard from "../components/MovieCard";

function MovieCatalog() {
  const movies = [
    {
      id: 1,
      title: "Interstellar",
      rating: 8.6,
      image:
        "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    },
    {
      id: 2,
      title: "Inception",
      rating: 8.8,
      image:
        "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    },
  ];

  return (
    <div>
      <h1>Movie Catalog</h1>

      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          title={movie.title}
          rating={movie.rating}
          image={movie.image}
        />
      ))}
    </div>
  );
}

export default MovieCatalog;