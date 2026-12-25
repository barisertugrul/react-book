import { useEffect, useState } from 'react'
import { getErrorMessage, getJson } from './api.js'
import CreatureBrowser from './components/CreatureBrowser.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'

function App() {
  const [creatures, setCreatures] = useState(null)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    const controller = new AbortController()

    async function loadCreatures() {
      try {
        const data = await getJson('liste.json', controller.signal)
        setCreatures(data)
      } catch (err) {
        if (controller.signal.aborted) return
        setError(getErrorMessage(err))
      }
    }

    loadCreatures()
    return () => controller.abort()
  }, [attempt])

  function handleRetry() {
    setError(null)
    setAttempt(attempt + 1)
  }

  return (
    <main className="page">
      <h1>Yaratık Atlası</h1>
      {error && (
        <ErrorMessage message={error} onRetry={handleRetry} />
      )}
      {!error && !creatures && (
        <p className="status">Yaratıklar yükleniyor...</p>
      )}
      {creatures && <CreatureBrowser creatures={creatures} />}
    </main>
  )
}

export default App
