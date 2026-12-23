import styles from './MovieItem.module.css'

function MovieItem({ movie, onToggle, onDelete }) {
  const titleClass = movie.watched ? styles.watched : undefined

  return (
    <li className={styles.item}>
      <label className={styles.label}>
        <input
          type="checkbox"
          checked={movie.watched}
          onChange={() => onToggle(movie.id)}
        />
        <span className={titleClass}>{movie.title}</span>
      </label>
      <span className={styles.year}>{movie.year}</span>
      {movie.watched && (
        <span className={styles.badge}>İzlendi</span>
      )}
      <button type="button" onClick={() => onDelete(movie.id)}>
        Sil
      </button>
    </li>
  )
}

export default MovieItem
