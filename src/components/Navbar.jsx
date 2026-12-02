import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ir } from '../utils/scroll'

const LINKS = [
  ['Inicio', 'inicio'],
  ['Cultos', 'cultos'],
  ['Eventos especiales', 'eventos'],
  ['Contacto', 'contacto'],
]


export default function Navbar() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="nav">
      <button className="nav__logo" onClick={() => ir('inicio')}>
        <img src="/img/logo.jpeg" alt="" /> La<span>Vid</span>
      </button>

      <nav className={`nav__links ${abierto ? 'is-open' : ''}`}>
        {LINKS.map(([label, id]) => (
          <button key={id} onClick={() => { ir(id); setAbierto(false) }}>{label}</button>
        ))}
        <Link to="/interno/escuelas" className="nav__mobile-link">Zona interna</Link>
      </nav>

      <Link to="/interno/escuelas" className="btn nav__cta">Zona interna →</Link>
      <button className="nav__burger" onClick={() => setAbierto(!abierto)} aria-label="Menú">
        {abierto ? '✕' : '☰'}
      </button>
    </header>
  )
}
