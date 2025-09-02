import styles from "./CardsContainer.module.css"
import Card from "../Card/Card"

function CardsContainer({movies}) {
	return (
		<div className={styles.cardsContainer}>
			{movies ? movies.map(movie =>
				<Card key={movie.id} data={movie} />
			) : <p>Carregando...</p>}
		</div>

	)
}

export default CardsContainer