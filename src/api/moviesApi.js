const URL = 'https://api.themoviedb.org/3'
const TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5NDAzY2E0MGE2NGI1ZmVhMzAwNWM2NDM5OTVlYTM3OSIsIm5iZiI6MTc5NDYwMDQ5NS41MDg5OTk4LCJzdWIiOiI2YWY3NmUyZmMyZDVlYWFlY2Y2ZGQ3NmIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.tk6PuH-ppGPS8p2gO6e6GvvbTGuwbDEXlBX84JOtOq0'

export const fetchMovies = async (url) => {
    try{
        const resp = await fetch(`${URL}${url}`,{ headers:
            {
                Authorization: `Bearer ${TOKEN}`,
                accept: "application/json",
            }
        })
        if(!resp.ok){
            throw new Error(`Error: ${resp.status}`)
        }
        const data = await resp.json()
        return data;

    } catch(error){
        console.log(error)
    }
}
export const fetchTrendingMovies = () => {
    return fetchMovies('/trending/movie/day')
}
export const fetchMovieDetails = (movieId) => {
    return fetchMovies(`/movie/${movieId}`)
}
export const fetchMovieCast = (movieId) => {
    return fetchMovies(`/movie/${movieId}/credits`)
}
export const fetchMovieReviews = (movieId) => {
    return fetchMovies(`/movie/${movieId}/reviews`)
}
export const fetchSearchMovie = (movieName) => {
    return fetchMovies(`/search/movie?query=${movieName}`)
}