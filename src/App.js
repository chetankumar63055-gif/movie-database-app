import {useState} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'
import Navbar from './components/Navbar'
import PopularMovies from './components/PopularMovies'
import TopRatedMovies from './components/TopRatedMovies'
import UpcomingMovies from './components/UpcomingMovies'
import SingleMovieDetails from './components/SingleMovieDetails'
import SearchedMovies from './components/SearchedMovies'
import './App.css'

const App = () => {
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const onSearchSubmit = query => {
    setSearchQuery(query)
  }

  return (
    <div className="app-container">
      <Navbar
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        onSearchSubmit={onSearchSubmit}
      />
      <Switch>
        <Route exact path="/" component={PopularMovies} />
        <Route exact path="/top-rated" component={TopRatedMovies} />
        <Route exact path="/upcoming" component={UpcomingMovies} />
        <Route exact path="/movie/:id" component={SingleMovieDetails} />
        <Route
          exact
          path="/search"
          render={props => (
            <SearchedMovies {...props} searchQuery={searchQuery} />
          )}
        />
        <Redirect to="/" />
      </Switch>
    </div>
  )
}

export default App
