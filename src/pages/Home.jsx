import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import './Pages.css'

export default function Home() {
  return (
    <section id="center" className="home-hero">
      <div className="hero">
        <img src={heroImg} className="base" width="170" height="179" alt="" />
        <img src={reactLogo} className="framework" alt="React logo" />
        <img src={viteLogo} className="vite" alt="Vite logo" />
      </div>
      <div>
        <h1>Bienvenue</h1>
        <p>Bienvenue sur l'application — commencez par explorer.</p>
      </div>
    </section>
  )
}
