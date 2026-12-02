import { ir } from '../utils/scroll'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <span className="badge"><i /> Iglesia cristiana · Domingos</span>

      <h1 className="hero__title">
        <span>La</span>
        <span className="out">Vid.</span>
      </h1>

      <p className="hero__sub">
        Cristo es el centro de todo. Una comunidad joven que permanece en Él, crece en su Palabra y
        vive su propósito. Ven como eres.
      </p>
      <p className="hero__verse">Juan 15:5 — Yo soy la vid, ustedes las ramas.</p>

      <div className="hero__cta">
        <button className="btn" onClick={() => ir('cultos')}>Únete este domingo</button>
        <button className="btn btn--ghost" onClick={() => ir('eventos')}>Ver eventos</button>
      </div>

      <div className="seal" aria-hidden="true">
        <svg viewBox="0 0 200 200" className="seal__ring">
          <defs>
            <path id="circulo" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
          </defs>
          <text>
            <textPath href="#circulo" textLength="500" lengthAdjust="spacing">
              PERMANECEMOS EN ÉL · PERMANECEMOS EN ÉL ·
            </textPath>
          </text>
        </svg>
        <span className="seal__cross">✝</span>
      </div>
    </section>
  )
}
