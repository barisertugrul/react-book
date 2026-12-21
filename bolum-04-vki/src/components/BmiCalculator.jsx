import { useState } from 'react'
import { calculateBmi } from '../bmi.js'
import BmiResult from './BmiResult.jsx'
import NumberField from './NumberField.jsx'
import styles from './BmiCalculator.module.css'

function BmiCalculator() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const heightCm = Number(height)
  const weightKg = Number(weight)
  const isValid = heightCm > 0 && weightKg > 0

  function handleHeightChange(value) {
    setHeight(value)
    setIsSubmitted(false)
  }

  function handleWeightChange(value) {
    setWeight(value)
    setIsSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitted(true)
  }

  function handleClear() {
    setHeight('')
    setWeight('')
    setIsSubmitted(false)
  }

  let result = (
    <p className={styles.hint}>
      Boyunuzu ve kilonuzu girip Hesapla düğmesine basın.
    </p>
  )
  if (isSubmitted && isValid) {
    result = <BmiResult bmi={calculateBmi(heightCm, weightKg)} />
  } else if (isSubmitted) {
    result = (
      <p className={styles.error}>
        Boy ve kilo sıfırdan büyük olmalı.
      </p>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <NumberField
        label="Boy"
        unit="cm"
        value={height}
        onChange={handleHeightChange}
      />
      <NumberField
        label="Kilo"
        unit="kg"
        value={weight}
        onChange={handleWeightChange}
      />
      <div className={styles.buttons}>
        <button type="submit">Hesapla</button>
        <button type="button" onClick={handleClear}>
          Temizle
        </button>
      </div>
      {result}
    </form>
  )
}

export default BmiCalculator
