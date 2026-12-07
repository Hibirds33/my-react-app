import { request } from "../api";
import SearchForm from "../components/SearchForm.tsx";
import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import type { MovieSearch } from "../api.ts";
import Loading from "../components/Loading.tsx";
import ErrorMessage from "../components/ErrorMessage.tsx";
function SearchPage() {
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [movie, setMovie] = useState("");

  const [dataMovie, setDataMovie] = useState<MovieSearch | null>(() => {
    try {
      const saved = localStorage.getItem('movie');
      return saved ? (JSON.parse(saved) as MovieSearch) : null;
    } catch {
      return null;
    }
  });
  function find(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (searchText.trim() === '') return;
    const newSearchText: string = searchText.trim().toLowerCase();
    setMovie(newSearchText);
    setSearchText("");
  }
  useEffect(() => {
    if (dataMovie) {
      localStorage.setItem('movie', JSON.stringify(dataMovie));
    } else {
      localStorage.removeItem('movie');
    }
  }, [dataMovie]);

  useEffect(() => {
    if (!movie.trim()) {
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    async function load() {
      try {
        const data = await request(movie, controller.signal);
        setDataMovie(data ?? null);
      } catch (err) {
        if (err instanceof Error) {
          if (err.name === 'AbortError') return;
          setError(err.message);
        } else if (typeof err === 'string') {
          setError(err);
        }
        setDataMovie(null);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [movie]);

  return (
    <>
      <form onSubmit={find}>
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <input type="submit" value="Find" />
      </form>
      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && dataMovie && <SearchForm dataMovie={dataMovie} />}
    </>
  );
}

export default SearchPage;