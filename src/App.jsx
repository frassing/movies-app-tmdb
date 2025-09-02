import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import SearchTab from './components/SearchTab/SearchTab'
import SeachBar from './components/SearchBar/SearchBar'
import { useEffect, useState } from 'react'
import styles from './App.module.css'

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
  const [searchResults, setSearchResults] = useState({ results: null,  totalPages: 0,   totalResults: 0 })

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

  const handleKeyDown = (e) => {
    if (e.code == "Enter") handleSearch()
  }

  const handleSearch = () => {
    setPage(1)
    setCurrSearch(inputValue.trim())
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

  useEffect(() => {
    setSearchResults({totalPages: 0, totalResults: 0, results: null})
    setInputValue('')
    setPage(1)
    setCurrSearch('')

  }, [activeTab])

  return (
    <>
      <Header />
      <SeachBar value={inputValue} onChange={setInputValue} onKeyDown={handleKeyDown} onClick={handleSearch} />

      <div className={styles.tabs}>
        <button type="button" className={activeTab == 'search' ? `${styles.active}` : undefined} onClick={() => setActiveTab('search')}>Pesquisar</button>
        <button type="button" className={activeTab == 'favorites' ? `${styles.active}` : undefined} onClick={() => setActiveTab('favorites')}>Favoritos</button>
      </div>
      <div className={styles.tabsContent}>
        {activeTab == 'search' ?
          <SearchTab page={page} searchResults={searchResults} onPageChange={handlePageChange} />
          :
          <h1>Favoritos</h1>}
      </div>
      <Footer />
    </>
  )
}

export default App
