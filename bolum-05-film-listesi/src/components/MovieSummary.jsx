import styles from './MovieSummary.module.css'

function MovieSummary({ movies }) {
  const watchedMovies = movies.filter((movie) => movie.watched)
  const toWatchCount = movies.length - watchedMovies.length

  return (
    <p className={styles.summary}>
      {movies.length} film · {watchedMovies.length} izlendi ·{' '}
      {toWatchCount} izlenecek
    </p>
  )
}

export default MovieSummary
