import { useState } from 'react'
import FilterButtons from './FilterButtons.jsx'
import MovieItem from './MovieItem.jsx'
import styles from './MovieList.module.css'

function MovieList({ movies, onToggle, onDelete }) {
  const [filter, setFilter] = useState('all')

  if (movies.length === 0) {
    return (
      <p className={styles.empty}>
        Listeniz boş. Yukarıdan bir film ekleyin.
      </p>
    )
  }

  let visibleMovies = movies
  if (filter === 'watched') {
    visibleMovies = movies.filter((movie) => movie.watched)
  } else if (filter === 'toWatch') {
    visibleMovies = movies.filter((movie) => !movie.watched)
  }

  return (
    <section>
      <FilterButtons value={filter} onChange={setFilter} />
      {visibleMovies.length === 0 ? (
        <p className={styles.empty}>Bu süzgece uyan film yok.</p>
      ) : (
        <ul className={styles.list}>
          {visibleMovies.map((movie) => (
            <MovieItem
              key={movie.id}
              movie={movie}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

export default MovieList
