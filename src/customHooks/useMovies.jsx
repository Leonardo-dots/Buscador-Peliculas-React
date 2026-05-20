import { useState, useRef  } from "react";

const APIURL = 'http://www.omdbapi.com/?apikey=20d739e2&s=';

export default function useMovies() {
    const [movies, setMovies] = useState([]);
    const [state, setState] = useState({ status: 'idle', error: null });
    const prevSearch = useRef('');

    const getMovies = async(search) => {
        try{
            if (search === prevSearch.current) return;
            setMovies([]);
            setState({ status: 'loading', error: null});
            prevSearch.current = search;
            const res = await fetch(APIURL + search);
            const data = await res.json();
            setMovies(data.Search ?? []);
            setState({ status: 'ok', error: null });
        } catch(error){ 
            setState({ status: 'error', error: error.message });
        }
    }

    // useEffect(() =>{
    //     fetch(APIURL + search)
    //     .then(res => res.json())
    //     .then(data => setMovies(data.Search ?? []))
    //     .catch(err => console.log(err))
    // }, [search]);


    return { movies, getMovies, state }
};