import styles from './NumberField.module.css'

function NumberField({ label, unit, value, onChange }) {
  return (
    <label>
      <span className={styles.label}>{label}</span>
      <input
        className={styles.input}
        type="number"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <span className={styles.unit}>{unit}</span>
    </label>
  )
}

export default NumberField
