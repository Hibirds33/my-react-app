import type { MovieDetails } from "../pages/MoviePage"
interface MovieDetailsCardProps {
    movieDetal: MovieDetails | null

}
function MovieDetailsCard({movieDetal} : MovieDetailsCardProps){
    return (
        <div className="movieDetal">
            <img src={movieDetal?.Poster} alt="" />
            <h1>{movieDetal?.Title}</h1>
            <p>{movieDetal?.Actors}</p>
            <p>{movieDetal?.Year}</p>
            <p>{movieDetal?.Plot}</p>
            <p>{movieDetal?.Director}</p>
            
        </div>
    )
}

export default MovieDetailsCard