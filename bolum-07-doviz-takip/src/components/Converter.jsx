import { useState } from 'react'
import styles from './Converter.module.css'

const moneyFormat = { style: 'currency', currency: 'TRY' }

function Converter({ rates }) {
  const [amount, setAmount] = useState('100')
  const [code, setCode] = useState('USD')

  const rate = rates.find((item) => item.code === code)
  const total = Number(amount) * rate.selling

  return (
    <section className={styles.converter}>
      <h2>Kaç TL eder?</h2>
      <div className={styles.fields}>
        <input
          type="number"
          min="0"
          aria-label="Tutar"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />
        <select
          aria-label="Döviz"
          value={code}
          onChange={(event) => setCode(event.target.value)}
        >
          {rates.map((item) => (
            <option key={item.code} value={item.code}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
      <p className={styles.total}>
        {total.toLocaleString('tr-TR', moneyFormat)}
      </p>
      <small>
        Satış kuruyla hesaplandı. Bilgi amaçlıdır, alım satım için
        kullanılmaz.
      </small>
    </section>
  )
}

export default Converter
