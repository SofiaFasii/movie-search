import { Link, useSearchParams } from "react-router-dom"
import { fetchSearchMovie } from "../api/moviesApi"
import { useEffect, useState } from "react"

export default function Movies(){
    const [serchParams, setSerchParams] = useSearchParams()
    const query = serchParams.get("query")
    const [movies, setMovies] = useState([])

    useEffect(() => {
        if (!query){
            setMovies([])
            return;
        }
        const getMovies = async () => {
            try{
                const data = await fetchSearchMovie(query)
                setMovies(data.results)
            } catch(error){
                console.log(error)
            }
        }
        getMovies()
    }, [query])

    const handleName = e => {
        e.preventDefault();
        const value = e.target.elements.searchInput.value.trim() 
        if(value){
            setSerchParams({query: value})
        } else{
            setSerchParams({})
        }
    }
    return(
        <>
            <form onSubmit={handleName}>
                <input placeholder="Search movie..." name="searchInput" defaultValue={query} style={{ marginTop: 20 }}/>
                <button type="submit">Search</button>
            </form>
            <ul>{movies.map(movie => (
                <li key={movie.id}><Link to={`/movies/${movie.id}`}>{movie.original_title}</Link></li>
            ))}</ul>
        </>
    )
}