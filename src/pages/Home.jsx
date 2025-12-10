import MovieCard from "../components/MovieCard";
import { useState, useEffect, useRef, useCallback } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

function Home() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const observer = useRef();

  const lastMovieElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading]
  );

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        let data;
        if (searchQuery.trim()) {
          data = await searchMovies(searchQuery, page);
        } else {
          data = await getPopularMovies(page);
        }

        setMovies((prevMovies) => {
          if (page === 1) return data.results;
          const newMovies = data.results.filter(
            (newMovie) => !prevMovies.some((m) => m.id === newMovie.id)
          );
          return [...prevMovies, ...newMovies];
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [page, searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    if (!query.trim()) return;
    setSearchQuery(query);
    setPage(1);
    setMovies([]);
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          name="search"
          placeholder="Search for movies..."
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      <div className="movies-grid">
        {movies.map((movie, index) => {
          if (movies.length === index + 1) {
            return (
              <div ref={lastMovieElementRef} key={movie.id}>
                <MovieCard movie={movie} />
              </div>
            );
          } else {
            return <MovieCard key={movie.id} movie={movie} />;
          }
        })}
      </div>

      {loading && <div className="loading">Loading more movies...</div>}
    </div>
  );
}

export default Home;
