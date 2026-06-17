function MovieCard({ title, rating, image }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>⭐ {rating}</p>
      <button>Book Now</button>
    </div>
  );
}

export default MovieCard;