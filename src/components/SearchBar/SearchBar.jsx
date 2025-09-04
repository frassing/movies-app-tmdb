import styles from "./SearchBar.module.css"

function SearchBar({ value, onChange, onNewSearch }) {
  const handleKeyDown = (e) => {
    if (e.code == "Enter") onNewSearch()
  }
  return (
    <div className={styles.searchBarContainer}>
      <input
        value={value}
        type='text'
        placeholder='Faça uma busca'
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => handleKeyDown(e)}
        className={styles.input}
        name="searchBar"
      />
      <button className={styles.buttonSearch} onClick={onNewSearch}>Buscar</button>
    </div>
  )
}

export default SearchBar