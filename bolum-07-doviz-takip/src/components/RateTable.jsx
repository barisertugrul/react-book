import styles from './RateTable.module.css'

const format = {
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
}

function RateTable({ rates }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">Döviz</th>
          <th scope="col">Alış (TL)</th>
          <th scope="col">Satış (TL)</th>
        </tr>
      </thead>
      <tbody>
        {rates.map((rate) => (
          <tr key={rate.code}>
            <th scope="row">
              {rate.code} <small>{rate.name}</small>
            </th>
            <td>{rate.buying.toLocaleString('tr-TR', format)}</td>
            <td>{rate.selling.toLocaleString('tr-TR', format)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default RateTable
