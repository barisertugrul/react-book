import styles from './TeamScore.module.css'

const pointOptions = [1, 2, 3]

function TeamScore({ name, score, onAdd }) {
  return (
    <section className={styles.card}>
      <h2>{name}</h2>
      <p className={styles.score}>{score}</p>
      <div className={styles.buttons}>
        {pointOptions.map((points) => (
          <button
            key={points}
            type="button"
            onClick={() => onAdd(points)}
          >
            +{points}
          </button>
        ))}
      </div>
    </section>
  )
}

export default TeamScore
