import { useEffect, useState } from 'react'
import styles from './SearchTab.module.css'
import CardsContainer from '../CardsContainer/CardsContainer'
import Pagination from '../Pagination/Pagination'

function SearchTab({ searchResults, page, onPageChange, onOpenDetails }) {
	const [ showResults, setShowResults ] = useState(false)
	const resultsExist = searchResults.results != null
	
	useEffect(()=>{
		if(resultsExist) {
			setShowResults(true)
		}
	}, [resultsExist])

	if (showResults) {
		return (
			<section className={styles.searchResults}>
				<div className={styles.resultsHeader}>
					<p>Resultados: {searchResults.totalResults}</p>
					<p>Página: {page}/{searchResults.totalPages}</p>
					<Pagination onPageChange={onPageChange} totalPages={searchResults.totalPages}/>
				</div>

				<CardsContainer movies={searchResults.results} onOpenDetails={onOpenDetails}/>
			</section>
		)
	} else {
		return <h2 className={styles.h2}>Comece a pesquisar para encontrar novos filmes.</h2>
	}
}

export default SearchTab