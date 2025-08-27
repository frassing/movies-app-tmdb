import styles from './Footer.module.css'

function Footer() {
	return (
		<footer className={styles.footer}>
			<p>Desenvolvido por Raquel Roessing | 2025</p>
			<p>Dados e imagens obtidas do TMDB.</p>
		</footer>
	)
}

export default Footer