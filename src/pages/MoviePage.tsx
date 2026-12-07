import { useParams } from "react-router";
import { useEffect, useState } from "react";
import  {movieDatails}  from "../api";
import MovieDetailsCard from "../components/MovieDetailsCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { useNavigate } from "react-router";


 export interface MovieDetails {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  imdbRating: string;
  Response: "True" | "False";
  Error?: string; 
    }
function MoviePage(){
    const { id} = useParams<{id: string}>();
    const [movieDetal, setMovieDetal] = useState<MovieDetails | null>(null)
     const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null); 
  const navigate = useNavigate();
    useEffect(()=> {
        const controller = new AbortController();
        async function load() {
            if(!id )return;
            try {
                const data = await movieDatails(id, controller.signal)
                setMovieDetal(data ?? null)
            }
            catch(err) {
                if (err instanceof Error && err.name !== "AbortError") {
                 setError(err.message);
                }
            }
             finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }  
        }
        load()
        return () => controller.abort();
    }, [movieDetal])
    return (
        <>
      <button onClick={() => navigate(-1)}>← Назад</button>

      
         {loading && <Loading />}
         {error && <ErrorMessage message={error} />}
         {!loading && !error && movieDetal && <MovieDetailsCard movieDetal={movieDetal}  />}
        

        </>
    )
}
export default MoviePage