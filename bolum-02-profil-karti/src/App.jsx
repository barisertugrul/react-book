import Card from './components/Card.jsx'
import ProfileCard from './components/ProfileCard.jsx'

function App() {
  return (
    <main className="page">
      <h1>Ekibimiz</h1>
      <div className="team">
        <ProfileCard
          name="Elif Kaya"
          job="Frontend geliştirici"
          bio="Erişilebilir arayüzler tasarlamayı sever."
          avatar="/avatars/elif.svg"
          github="https://example.com/github/elif"
          linkedin="https://example.com/linkedin/elif"
        />
        <ProfileCard
          name="Mert Demir"
          job="Backend geliştirici"
          bio="Hızlı ve sade API'ler yazar."
          avatar="/avatars/mert.svg"
          github="https://example.com/github/mert"
          linkedin="https://example.com/linkedin/mert"
        />
        <ProfileCard
          name="Zeynep Arslan"
          job="Ürün tasarımcısı"
          avatar="/avatars/zeynep.svg"
          github="https://example.com/github/zeynep"
          linkedin="https://example.com/linkedin/zeynep"
        />
      </div>
      <Card>
        <h2>Bize katılın</h2>
        <p>Yeni ekip arkadaşları arıyoruz.</p>
      </Card>
    </main>
  )
}

export default App
