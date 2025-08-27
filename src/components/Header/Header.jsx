import styles from './Header.module.css'

function Header() {
	return (
		<header className={styles.header}>
			<h1>Biblioteca de filmes</h1>
			<img className={styles.logoTmdb} src='https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_1-5bdc75aaebeb75dc7ae79426ddd9be3b2be1e342510f8202baf6bffa71d7f5c4.svg' alt='Logo TMDB' />
		</header>
	)
}

export default Header