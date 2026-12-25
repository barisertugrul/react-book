import { getImageUrl } from '../api.js'
import styles from './CreatureCard.module.css'

function CreatureCard({ creature, isSelected, onSelect }) {
  return (
    <li>
      <button
        type="button"
        className={styles.card}
        aria-pressed={isSelected}
        onClick={() => onSelect(creature.slug)}
      >
        <img
          src={getImageUrl(creature.image)}
          alt=""
          width="112"
          height="112"
        />
        <strong>{creature.name}</strong>
        <span className={styles.type}>{creature.type}</span>
      </button>
    </li>
  )
}

export default CreatureCard
