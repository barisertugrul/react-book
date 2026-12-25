import { useEffect, useState } from 'react'
import { getErrorMessage, getRates } from './api.js'
import Converter from './components/Converter.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'
import RateTable from './components/RateTable.jsx'

function App() {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    const controller = new AbortController()

    async function loadRates() {
      try {
        setData(await getRates(controller.signal))
      } catch (err) {
        if (controller.signal.aborted) return
        setError(getErrorMessage(err))
      }
    }

    loadRates()
    return () => controller.abort()
  }, [attempt])

  function handleRetry() {
    setError(null)
    setAttempt(attempt + 1)
  }

  return (
    <main className="page">
      <h1>Döviz Takip</h1>
      {error && (
        <ErrorMessage message={error} onRetry={handleRetry} />
      )}
      {!error && !data && (
        <p className="status">Kurlar yükleniyor...</p>
      )}
      {data && (
        <>
          <p className="status">Merkez Bankası, {data.date}</p>
          <RateTable rates={data.rates} />
          <Converter rates={data.rates} />
        </>
      )}
    </main>
  )
}

export default App
