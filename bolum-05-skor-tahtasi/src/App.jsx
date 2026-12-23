import { useState } from 'react'
import TeamScore from './components/TeamScore.jsx'

function App() {
  const [homeScore, setHomeScore] = useState(0)
  const [awayScore, setAwayScore] = useState(0)

  function handleReset() {
    setHomeScore(0)
    setAwayScore(0)
  }

  return (
    <main className="page">
      <h1>Skor tahtası</h1>
      <div className="teams">
        <TeamScore
          name="Ev sahibi"
          score={homeScore}
          onAdd={(points) => setHomeScore(homeScore + points)}
        />
        <TeamScore
          name="Konuk"
          score={awayScore}
          onAdd={(points) => setAwayScore(awayScore + points)}
        />
      </div>
      <button
        type="button"
        disabled={homeScore === 0 && awayScore === 0}
        onClick={handleReset}
      >
        Skorları sıfırla
      </button>
    </main>
  )
}

export default App
