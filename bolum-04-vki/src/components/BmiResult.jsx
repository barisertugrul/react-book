import { getCategory } from '../bmi.js'
import styles from './BmiResult.module.css'

function BmiResult({ bmi }) {
  const text = bmi.toLocaleString('tr-TR', {
    minimumFractionDigits: 1,
  })

  return (
    <div className={styles.result}>
      <p className={styles.value}>{text}</p>
      <p className={styles.category}>{getCategory(bmi)}</p>
    </div>
  )
}

export default BmiResult
