import Badge from "./Badge.jsx";

export default function MovieCard({ title, year, genre, poster }) {
  const fallbackPoster = "https://via.placeholder.com/120x180?text=No+Image";

  return (
    <div className="movie-card">
      <img
        src={poster !== "N/A" ? poster : fallbackPoster}
        alt={title}
        className="poster-medium"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = fallbackPoster;
        }}
      />
      <h3>{title}</h3>
      <Badge label={`Year: ${year}`} />
      <Badge label={`Genre: ${genre}`} />
    </div>
  );
}
