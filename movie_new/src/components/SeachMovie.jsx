import { useState, useEffect, useRef } from "react";
import MovieCard from "./MovieCard.jsx";

const API_KEY = "c9fcb908";
const BASE = "https://www.omdbapi.com/";
const DEFAULT_MOVIES = [
  "Inception",
  "Interstellar",
  "The Dark Knight",
  "Parasite",
  "The Matrix",
  "Forrest Gump",
  "Gladiator",
  "Titanic",
  "Avengers: Endgame",
  "Joker"
];


export default function SearchMovie() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const controllerRef = useRef(null);

  useEffect(() => {
  if (!query) {
    // Fetch hardcoded movies
    Promise.all(
      DEFAULT_MOVIES.map(title =>
        fetch(`${BASE}?apikey=${API_KEY}&t=${encodeURIComponent(title)}`)
          .then(res => res.json())
      )
    ).then(results => {
      const validMovies = results.filter(movie => movie.Response === "True");
      setMovies(validMovies);
    });
    return;
  }

  const timeoutId = setTimeout(() => {
    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    controllerRef.current = new AbortController();

    fetch(`${BASE}?apikey=${API_KEY}&s=${query}`, {
      signal: controllerRef.current.signal,
    })
      .then(res => res.json())
      .then(data => {
        if (data.Search) {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
      })
      .catch(err => {
        if (err.name !== "AbortError") {
          console.error("Fetch error:", err);
        }
      });
  }, 500);

  return () => clearTimeout(timeoutId);
}, [query]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="form-field"
      />

      <div>
        {movies.map(movie => (
          <MovieCard
          key={movie.imdbID || movie.Title}
          title={movie.Title}
          year={movie.Year}
          genre={movie.Genre || "N/A"}
          poster={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/120x180"}/>
        
        ))}
      </div>
    </div>
  );
}
