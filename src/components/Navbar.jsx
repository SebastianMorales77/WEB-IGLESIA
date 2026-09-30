import { useState } from 'react'

const links = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Reuniones', href: '#reuniones' },
    { label: 'Jóvenes', href: '#jovenes' },
    { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <header>
            <nav className="navbar">
                <a href="#inicio" className="logo" aria-label="Iglesia La Vid">
                    <img src="public/img/logo.jpeg" alt="Iglesia La Vid" />
                </a>

                <ul className="links">
                    {links.map((l) => (
                        <li key={l.href}><a href={l.href}>{l.label}</a></li>
                    ))}
                </ul>

                <a href="#reuniones" className="action_btn">Visítanos</a>

                <button
                    className="toggle_btn"
                    aria-label="Menú"
                    onClick={() => setOpen(!open)}
                >
                    {open ? '✕' : '☰'}
                </button>
            </nav>

            <ul className={`dropdown_menu ${open ? 'open' : ''}`}>
                {links.slice(0, 4).map((l) => (
                    <li key={l.href}>
                        <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
                    </li>
                ))}
                <li>
                    <a href="#reuniones" className="action_btn" onClick={() => setOpen(false)}>Visítanos</a>
                </li>
            </ul>
        </header>
    )
}