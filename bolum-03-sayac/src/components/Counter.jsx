import { useState } from 'react'
import styles from './Counter.module.css'

function Counter({ name, goal, unit }) {
  const [count, setCount] = useState(0)

  const remaining = goal - count
  const isDone = remaining <= 0
  const message = isDone
    ? 'Bugünlük tamam!'
    : `${remaining} ${unit} kaldı`

  return (
    <section className={styles.card}>
      <h2>{name}</h2>
      <p className={styles.count}>
        {count} / {goal}
      </p>
      <p>{message}</p>
      <div className={styles.buttons}>
        <button onClick={() => setCount(count + 1)}>Ekle</button>
        <button disabled={count === 0} onClick={() => setCount(0)}>
          Sıfırla
        </button>
      </div>
    </section>
  )
}

export default Counter
