export default function Movies({ movies }) {
    return (
            <ul>
                {movies.map(movie => (
                    <li key={movie.imdbID}>
                        <h2>{movie.Title}</h2>
                        <img src={movie.Poster} alt={movie.Title} />
                        <span>{movie.Year}</span>
                    </li>
                ))}
            </ul>
        )
}