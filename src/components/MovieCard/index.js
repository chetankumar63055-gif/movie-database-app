import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = ({movie}) => {
  const {id, title, poster_path, vote_average} = movie
  const imageUrl = `https://image.tmdb.org/t/p/w500${poster_path}`

  return (
    <li className="movie-card">
      <img src={imageUrl} alt={title} className="movie-poster" />
      <h3 className="movie-title">{title}</h3>
      <p className="movie-rating">{vote_average}</p>
      <Link to={`/movie/${id}`}>
        <button type="button" className="view-details-btn">
          View Details
        </button>
      </Link>
    </li>
  )
}

export default MovieCard
