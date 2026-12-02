const ANIO = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__logo">La<span>Vid</span></p>
      <p>“Yo soy la vid, ustedes las ramas.” — Juan 15:5</p>
      <small>© {ANIO} La Vid · Iglesia Cristiana</small>
    </footer>
  )
}
