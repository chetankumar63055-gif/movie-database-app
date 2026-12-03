import {useState, useEffect} from 'react'
import MovieCard from '../MovieCard'
import './index.css'

const API_KEY = 'f32b79895b21468afbdd6d5342cbf3da'

const TopRatedMovies = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchTopRatedMovies = async () => {
      setIsLoading(true)
      const url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`
      const response = await fetch(url)
      const data = await response.json()
      if (response.ok) {
        setMovies(data.results)
      }
      setIsLoading(false)
    }

    fetchTopRatedMovies()
  }, [page])

  return (
    <div className="movies-page-container">
      {isLoading ? (
        <p className="loader">Loading...</p>
      ) : (
        <>
          <ul className="movies-grid">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </ul>
          <div className="pagination-controls">
            <button
              type="button"
              onClick={() => setPage(prev => Math.max(prev - 1, 1))}
              disabled={page === 1}
            >
              Prev
            </button>
            <span>{page}</span>
            <button type="button" onClick={() => setPage(prev => prev + 1)}>
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default TopRatedMovies
