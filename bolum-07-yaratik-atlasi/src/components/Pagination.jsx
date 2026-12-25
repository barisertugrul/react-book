import styles from './Pagination.module.css'

function Pagination({ page, pageCount, onChange }) {
  return (
    <nav className={styles.pagination} aria-label="Sayfalar">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        Önceki
      </button>
      <span>
        {page} / {pageCount}
      </span>
      <button
        type="button"
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      >
        Sonraki
      </button>
    </nav>
  )
}

export default Pagination
