import { NavLink, Link } from 'react-router-dom'

export default function NavInterno() {
  return (
    <header className="nav">
      <Link to="/" className="nav__logo">
        <img src="/img/logo.jpeg" alt="" /> La<span>Vid</span> <small>interno</small>
      </Link>
      <nav className="nav__links nav__links--row">
        <NavLink to="/interno/escuelas">Escuelas</NavLink>
        <NavLink to="/interno/ministerios">Ministerios</NavLink>
      </nav>
      <Link to="/" className="btn nav__cta">← Sitio público</Link>
    </header>
  )
}
