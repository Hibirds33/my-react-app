import { Link } from "react-router"
import type { MovieSearch } from "../api.ts"

interface SearchFormProps {
  
    dataMovie: MovieSearch | null
}
function SearchForm({

    dataMovie
}: SearchFormProps){
    return (<>
    
    <div className="movieCards">{dataMovie && dataMovie.Search?.map((movie)=> {
        return (
          <div className="movieCard" key={movie.imdbID}>
    {movie.Poster !== 'N/A' 
        ? <img src={movie.Poster} alt={`Постер: ${movie.Title}`} />
        : <div className="poster-placeholder">Нет постера</div>
    }
    <Link to={`/movie/${movie.imdbID}`}>{movie.Title}</Link>
</div>
        )

    })}</div>
    </>)
}
export default SearchForm