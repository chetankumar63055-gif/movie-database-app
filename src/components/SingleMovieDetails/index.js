import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import './index.css'

const API_KEY = 'f32b79895b21468afbdd6d5342cbf3da'

const SingleMovieDetails = () => {
  const {id} = useParams()
  const [movieDetails, setMovieDetails] = useState(null)
  const [cast, setCast] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchDetailsAndCast = async () => {
      setIsLoading(true)
      const detailsUrl = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
      const creditsUrl = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`

      const [detailsRes, creditsRes] = await Promise.all([
        fetch(detailsUrl),
        fetch(creditsUrl),
      ])

      const detailsData = await detailsRes.json()
      const creditsData = await creditsRes.json()

      if (detailsRes.ok) setMovieDetails(detailsData)
      if (creditsRes.ok) setCast(creditsData.cast)
      setIsLoading(false)
    }

    fetchDetailsAndCast()
  }, [id])

  if (isLoading || !movieDetails) return <p className="loader">Loading...</p>

  const {title, poster_path, vote_average, runtime, genres, release_date, overview} = movieDetails

  return (
    <div className="single-movie-container">
      <div className="movie-details-section">
        <img src={`https://image.tmdb.org/t/p/w500${poster_path}`} alt={title} className="details-poster" />
        <div className="details-info">
          <h2>{title}</h2>
          <p>{vote_average}</p>
          <p>{runtime}</p>
          <p>{genres && genres.map(g => g.name).join(', ')}</p>
          <p>{release_date}</p>
          <p>{overview}</p>
        </div>
      </div>
      <h3>Cast</h3>
      <ul className="cast-grid">
        {cast.map(member => (
          <li key={member.cast_id || member.id} className="cast-card">
            <img
              src={member.profile_path ? `https://image.tmdb.org/t/p/w200${member.profile_path}` : 'https://via.placeholder.com/200x300?text=No+Image'}
              alt={member.name}
              className="cast-image"
            />
            <p className="cast-original-name">{member.original_name}</p>
            <p className="cast-character-name">{member.character}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SingleMovieDetails
