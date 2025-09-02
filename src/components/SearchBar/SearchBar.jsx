import styles from "./SearchBar.module.css"

function SearchBar({ value, onChange, onKeyDown, onClick }) {
  return (
    <div className={styles.searchBarContainer}>
      <input value={value} type='text' placeholder='Faça uma busca' onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => onKeyDown(e)} className={styles.input} />
      <button className={styles.buttonSearch} onClick={onClick}>Buscar</button>
    </div>
  )
}

export default SearchBar