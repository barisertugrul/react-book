import { useState } from 'react'
import Clock from './components/Clock.jsx'

function App() {
  const [isVisible, setIsVisible] = useState(true)

  return (
    <main className="page">
      <h1>Canlı saat</h1>
      {isVisible && <Clock />}
      <button
        type="button"
        onClick={() => setIsVisible(!isVisible)}
      >
        {isVisible ? 'Saati gizle' : 'Saati göster'}
      </button>
    </main>
  )
}

export default App
