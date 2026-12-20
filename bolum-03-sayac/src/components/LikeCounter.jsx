import { useState } from 'react'
import styles from './LikeCounter.module.css'

function LikeCounter() {
  const [count, setCount] = useState(0)

  function handleLike() {
    setCount(count + 1)
  }

  function handleReset() {
    setCount(0)
  }

  return (
    <section className={styles.box}>
      <h2>Beğeni sayacı</h2>
      <p className={styles.count}>{count}</p>
      <p>{count === 0 ? 'Henüz beğeni yok' : 'Teşekkürler!'}</p>
      <div className={styles.buttons}>
        <button onClick={handleLike}>Beğen</button>
        <button disabled={count === 0} onClick={handleReset}>
          Sıfırla
        </button>
      </div>
    </section>
  )
}

export default LikeCounter
