import styles from './Card.module.css'

function formatYear(date = '') {
	return date.slice(0,4)
}

function Card({ data, handleSeeDetails }) {
	const releasedYear = formatYear(data.release_date)
	return (
		<div className={styles.card}>
			{data.poster_path ? <picture>
				<img src={'https://image.tmdb.org/t/p/w300' + data.poster_path} alt={data.title}/>
			</picture> : <p>no image here</p>}
			<div className={styles.cardDescription}>
				<h3 className={styles.cardTitle}>{data.title}</h3>
				<p>{releasedYear && "Ano: "+releasedYear}</p>
				<button className={styles.buttonDetails} onClick={() => handleSeeDetails(data.id)}>Ver mais</button>
			</div>
		</div>
	)
}

export default Card
