import styles from './DetailsModal.module.css'

function DetailsModal({ isOpen, handleCloseModal, movie }) {
	return (
		<>
			<div className={`${isOpen ? `${styles.overlay} ${styles.open}` : `${styles.open}`}`}></div>
			<dialog open={isOpen} className={styles.modalElement}>

				<header className={`${styles.modalHeader} ${styles.row}`}>
					<h3>{movie.title}</h3>
					<button type="button" onClick={handleCloseModal}>X</button>
				</header>

				<section className={styles.modalContent}>
					{movie.poster_path && <picture className={styles.row}>
						<img src={'https://image.tmdb.org/t/p/w300' + movie.poster_path} alt={movie.title} />
					</picture>}

					<div>
						<div className={styles.columnSection}>
							<hgroup className={`${styles.averageScore}`}>
								<h4>Média:</h4>
								<p>{movie.vote_average}</p>
							</hgroup>
							<button className={styles.favoriteBtn} type='button' onClick={() => console.log('favoritar filme', movie.id)}>Favoritar</button>
						</div>

						{movie.overview && <hgroup className={styles.contentGroup}>
							<h4>Sinopse:</h4>
							<p>{movie.overview}</p>
						</hgroup>}

						{movie.genres && <div className={styles.contentGroup}>
							<h4>Gêneros:</h4>
							{movie.genres.map(g => <span key={g.id} className={styles.genreName}>{g.name}</span>)}
						</div>}

						{movie.director && <hgroup className={styles.contentGroup}>
							<h4>Direção:</h4>
							{movie.director.map(person => <p key={person.id}>{person.name}</p>)}
						</hgroup>}
					</div>

					{movie.cast && <div className={`${styles.contentGroup} ${styles.cast}`}>
						<h4>Elenco:</h4>
						<ul className={styles.castList}>
							{movie.cast && movie.cast.map(person =>
								<li key={person.id}>
									<img src={'https://image.tmdb.org/t/p/w200' + person.profile_path} alt={person.name} />
									<p>{person.name} - {person.character}</p>
								</li>
							)}
						</ul>
					</div>}
				</section>
			</dialog>
		</>
	)

}

export default DetailsModal