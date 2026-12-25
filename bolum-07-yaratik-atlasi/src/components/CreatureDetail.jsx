import { getImageUrl } from '../api.js'
import styles from './CreatureDetail.module.css'

function CreatureDetail({ creature, onClose }) {
  return (
    <article className={styles.detail}>
      <img
        src={getImageUrl(creature.image)}
        alt={`${creature.name} çizimi`}
        width="176"
        height="176"
      />
      <div>
        <h2>{creature.name}</h2>
        <p>{creature.description}</p>
        <ul className={styles.facts}>
          <li>Tür: {creature.type}</li>
          <li>Boy: {creature.heightCm} cm</li>
          <li>
            Kilo: {creature.weightKg.toLocaleString('tr-TR')} kg
          </li>
          <li>En sevdiği şey: {creature.likes}</li>
        </ul>
        <button type="button" onClick={onClose}>
          Kapat
        </button>
      </div>
    </article>
  )
}

export default CreatureDetail
