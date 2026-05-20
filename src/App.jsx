import useMovies from './customHooks/useMovies';
import Movies from './components/movies';

export default function App(){
    const { movies, getMovies, state } = useMovies();

     const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newSearch = (formData.get('search'));

        getMovies(newSearch);
    }

    const renderStatus = () => {
        if(state.status === 'idle') return <p>Realiza tu busqueda</p>;
        if(state.status === 'loading') return <p>Cargando...</p>;
        if(state.status === 'ok' && movies.length === 0) return <p>No se encontraron resultados</p>;
        if(state.status === 'error') return <p>Error: {state.error}</p>;
    }

    return(
        <>
        <h1>Peliculas</h1>
        <header>
            <form onSubmit={ handleSubmit }>
                <input name='search' type="text" placeholder="Buscar pelicula"/>
                <button>Buscar</button>
            </form>
        </header>
        <main>
            { renderStatus() }
            <Movies movies={movies}/>
        </main>
        </>
    )
}