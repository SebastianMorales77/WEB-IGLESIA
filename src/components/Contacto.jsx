import { WHATSAPP } from '../data/ministerios'

export default function Contacto() {
  return (
    <section id="contacto" className="sec">
      <span className="badge"><i /> Contacto</span>
      <h2 className="giant">Visítanos <span className="out">este domingo.</span></h2>
      <div className="cards">
        <article className="card">
          <span className="card__tag">Dónde</span>
          <h3>Medellín, Antioquia</h3>
          <p>Escribe tu dirección aquí.</p>
        </article>
        <article className="card">
          <span className="card__tag">Cuándo</span>
          <h3>Domingos · 10:00 a. m.</h3>
          <p>Te esperamos con los brazos abiertos.</p>
        </article>
        <article className="card">
          <span className="card__tag">Escríbenos</span>
          <h3>WhatsApp</h3>
          <p><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">Enviar mensaje →</a></p>
        </article>
      </div>
    </section>
  )
}
