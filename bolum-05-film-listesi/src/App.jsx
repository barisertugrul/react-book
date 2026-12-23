import { useState } from 'react'
import MovieForm from './components/MovieForm.jsx'
import MovieList from './components/MovieList.jsx'
import MovieSummary from './components/MovieSummary.jsx'
import { initialMovies } from './movies.js'

function App() {
  const [movies, setMovies] = useState(initialMovies)

  function handleAdd(title, year) {
    const newMovie = {
      id: crypto.randomUUID(),
      title,
      year,
      watched: false,
    }
    setMovies([...movies, newMovie])
  }

  function handleToggle(id) {
    setMovies(
      movies.map((movie) =>
        movie.id === id
          ? { ...movie, watched: !movie.watched }
          : movie,
      ),
    )
  }

  function handleDelete(id) {
    setMovies(movies.filter((movie) => movie.id !== id))
  }

  return (
    <main className="page">
      <h1>Film listem</h1>
      {movies.length > 0 && <MovieSummary movies={movies} />}
      <MovieForm onAdd={handleAdd} />
      <MovieList
        movies={movies}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </main>
  )
}

export default App
