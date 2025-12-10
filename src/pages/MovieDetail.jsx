import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "../css/MovieDetail.css"; 

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovie() {
      try {
        setLoading(true);
        setError(null);
        
    
        const API_KEY = "cf039bb380a6cb6494cebac6a35ac9b0"; // ⚠️ Move this to .env later!
        
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
        );
        
        if (!response.ok) {
          throw new Error("Failed to fetch movie details");
        }
        
        const data = await response.json();
        setMovie(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
  }, [id]);

  if (loading) return <div className="loading-text">Loading movie details...</div>;
  if (error) return <div className="error-text">Error: {error}</div>;
  if (!movie) return <div className="error-text">No movie found.</div>;

  return (
    <div className="movie-detail-container">
      {/* Left Column: Poster */}
      <div className="movie-detail-poster">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "https://via.placeholder.com/500x750?text=No+Image"
          }
          alt={movie.title}
        />
      </div>

     
      <div className="movie-detail-info">
        <h1 className="movie-title">{movie.title}</h1>

        <div className="movie-meta">
          <span className="movie-release">
            {movie.release_date ? movie.release_date.split("-")[0] : "N/A"}
          </span>
          <span className="movie-runtime">
            {movie.runtime ? `${movie.runtime}m` : ""}
          </span>
          <span className="movie-rating">
            ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
          </span>
        </div>

        <p className="movie-overview">{movie.overview}</p>

        {movie.genres && (
          <div className="movie-genres">
            {movie.genres.map((genre) => (
              <span key={genre.id} className="genre-tag">
                {genre.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieDetail;