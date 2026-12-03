import {Link, withRouter} from 'react-router-dom'
import './index.css'

const Navbar = props => {
  const {searchInput, setSearchInput, onSearchSubmit, history} = props

  const handleSearch = event => {
    event.preventDefault()
    if (searchInput.trim() !== '') {
      onSearchSubmit(searchInput)
      history.push('/search')
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <h1>movieDB</h1>
      </Link>
      <ul className="nav-links">
        <li>
          <Link to="/" className="nav-link">
            <h1>Popular</h1>
          </Link>
        </li>
        <li>
          <Link to="/top-rated" className="nav-link">
            <h1>Top Rated</h1>
          </Link>
        </li>
        <li>
          <Link to="/upcoming" className="nav-link">
            <h1>Upcoming</h1>
          </Link>
        </li>
      </ul>
      <form className="search-container" onSubmit={handleSearch}>
        <input
          type="text"
          className="search-input"
          placeholder="Search movies..."
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
    </nav>
  )
}

export default withRouter(Navbar)
