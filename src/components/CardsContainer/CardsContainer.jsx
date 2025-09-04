import styles from "./CardsContainer.module.css"
import Card from "../Card/Card"

function CardsContainer({movies, onOpenDetails}) {
	return (
		<div className={styles.cardsContainer}>
			{movies ? movies.map(movie =>
				<Card key={movie.id} data={movie} handleSeeDetails={onOpenDetails} />
			) : <p>Carregando...</p>}
		</div>

	)
}

export default CardsContainer