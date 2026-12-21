import BmiCalculator from './components/BmiCalculator.jsx'

function App() {
  return (
    <main className="page">
      <h1>VKİ hesaplayıcı</h1>
      <BmiCalculator />
      <p className="note">
        Vücut kitle indeksi yetişkinler için kaba bir ölçüdür.
        Bu hesap bilgi amaçlıdır, tıbbi değerlendirmenin yerini
        tutmaz.
      </p>
    </main>
  )
}

export default App
