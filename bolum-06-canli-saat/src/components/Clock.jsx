import { useEffect, useState } from 'react'
import styles from './Clock.module.css'

const dateOptions = {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  weekday: 'long',
}

function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => clearInterval(timerId)
  }, [])

  return (
    <section className={styles.card}>
      <p className={styles.time}>
        {now.toLocaleTimeString('tr-TR')}
      </p>
      <p className={styles.date}>
        {now.toLocaleDateString('tr-TR', dateOptions)}
      </p>
    </section>
  )
}

export default Clock
