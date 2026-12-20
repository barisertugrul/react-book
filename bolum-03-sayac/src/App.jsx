import Counter from './components/Counter.jsx'
import LikeCounter from './components/LikeCounter.jsx'

function App() {
  return (
    <main className="page">
      <h1>Günlük takip</h1>
      <div className="trackers">
        <Counter name="Su" goal={8} unit="bardak" />
        <Counter name="Kahve" goal={2} unit="fincan" />
        <Counter name="Mola" goal={4} unit="mola" />
      </div>
      <LikeCounter />
    </main>
  )
}

export default App
