import { useState } from 'react'
import styles from './MovieForm.module.css'

function MovieForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [year, setYear] = useState('')

  const trimmedTitle = title.trim()
  const isValid = trimmedTitle !== '' && Number(year) > 0

  function handleSubmit(event) {
    event.preventDefault()
    if (!isValid) return
    onAdd(trimmedTitle, Number(year))
    setTitle('')
    setYear('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.title}
        aria-label="Film adı"
        placeholder="Film adı"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        className={styles.year}
        type="number"
        aria-label="Yıl"
        placeholder="Yıl"
        value={year}
        onChange={(event) => setYear(event.target.value)}
      />
      <button type="submit" disabled={!isValid}>
        Ekle
      </button>
    </form>
  )
}

export default MovieForm
