import styles from "./Pagination.module.css"

function Pagination({onPageChange, totalPages}) {
	return (
		<div className={styles.pageActions}>
			<button className={styles.buttonPage} onClick={() => onPageChange('start', totalPages)}>Início</button>
			<button className={`${styles.buttonPage} ${styles.btnSpecial}`} onClick={() => onPageChange('prev', totalPages)}>Anterior</button>
			<button className={`${styles.buttonPage} ${styles.btnSpecial}`} onClick={() => onPageChange('next', totalPages)}>Próximo</button>
			<button className={styles.buttonPage} onClick={() => onPageChange('end', totalPages)}>Fim</button>
		</div>
	)
}

export default Pagination