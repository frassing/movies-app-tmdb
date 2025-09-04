import styles from './App.module.css'
import { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import SearchBar from './components/SearchBar/SearchBar'
import MovieDetailsModal from './components/MovieDetailsModal/MovieDetailsModal'
import SearchTab from './components/SearchTab/SearchTab'
import FavoritesTab from './components/FavoritesTab/FavoritesTab'

const API_KEY = import.meta.env.VITE_API_KEY
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

function App() {
  const [activeTab, setActiveTab] = useState('search')
  const [page, setPage] = useState(1)
  const [currSearch, setCurrSearch] = useState('')
  const [inputValue, setInputValue] = useState('')
  const [searchResults, setSearchResults] = useState({ results: null, totalPages: 0, totalResults: 0 })

  const [movieDetails, setMovieDetails] = useState([])
  const [showModal, setShowModal] = useState(false)

  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem('filmesFavoritos') ?? '[]')
  )

  const handlePageChange = (type, max = 1) => {
    if (type == 'prev' && page > 1) {
      setPage(page - 1)
    } else if (type == 'next' && page < max) {
      setPage(page + 1)
    } else if (type == 'start') {
      setPage(1)
    } else if (type == 'end') {
      setPage(max)
    }
  }

  const handleSearch = () => {
    setPage(1)
    setCurrSearch(inputValue.trim())
  }

  const handleToggleFavorite = (movie) => {
    const newFavorite = { id: movie.id, title: movie.title, release_date: movie.release_date, poster_path: movie.poster_path }
    let newList = null
    const alreadyExists = favorites.some((favMovie) => favMovie.id == movie.id)

    if (alreadyExists) {
      newList = favorites.filter((favMovie) => favMovie.id != movie.id)
    } else {
      newList = favorites.concat(newFavorite)
    }
    localStorage.setItem('filmesFavoritos', JSON.stringify(newList))
    setFavorites(newList)
  }

  const handleMovieDetails = (id) => {
    const movie = getMovieDetails(id)
    if (movie) {
      setTimeout(() => {
        setShowModal(true)
        scrollTo(0, 0)
      }, 600)
    }
  }

  const getMovieDetails = async (id) => {
    await fetch(`https://api.themoviedb.org/3/movie/${id}?append_to_response=credits&language=pt-br`, options)
      .then(res => res.json())
      .then(data => {
        const cast = data.credits.cast.filter(p => p.order < 12)
        const director = data.credits.crew.filter(p => p.job == 'Director')
        setMovieDetails({ ...data, director: director, cast: cast })
      })
      .catch(err => console.log('Erro:', err.message))
  }

  useEffect(() => {
    const searchMovies = async (searchTerm, page) => {
      await fetch(`https://api.themoviedb.org/3/search/movie?query=${searchTerm}&include_adult=false&language=pt-br&page=${page}`, options)
        .then(res => res.json())
        .then(data => {
          setSearchResults({
            results: data.results,
            totalPages: data.total_pages,
            totalResults: data.total_results
          })
        })
        .catch(err => console.log(err.message))
    }

    if (currSearch !== '') {
      if (activeTab == 'search') {
        searchMovies(currSearch, page)
      }
    }

    return () => {
      setSearchResults({ ...searchResults, results: null })
    }

  }, [currSearch, page])

  return (
    <>
      <Header />
      <SearchBar value={inputValue} onChange={setInputValue} onNewSearch={handleSearch} />

      <div className={styles.tabs}>
        <button type="button" className={activeTab == 'search' ? `${styles.active}` : undefined} onClick={() => setActiveTab('search')}>Pesquisar</button>
        <button type="button" className={activeTab == 'favorites' ? `${styles.active}` : undefined} onClick={() => setActiveTab('favorites')}>Favoritos</button>
      </div>

      <section className={styles.tabsContent}>
        {activeTab == 'search' ?
          <SearchTab page={page} searchResults={searchResults} onPageChange={handlePageChange} onOpenDetails={handleMovieDetails} />
          :
          <FavoritesTab favorites={favorites} onOpenDetails={handleMovieDetails} />}
      </section>
      <Footer />
      <MovieDetailsModal isOpen={showModal} movie={movieDetails} onToggleFavorite={handleToggleFavorite} handleCloseModal={() => setShowModal(false)} favorites={favorites} />
    </>
  )
}

export default App
