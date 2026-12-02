import { CULTOS } from '../data/cultos'

export default function Cultos() {
  return (
    <section id="cultos" className="sec">
      <span className="badge"><i /> Cultos</span>
      <h2 className="giant">Ven <span className="out">como eres.</span></h2>
      <p className="lead">Hay un lugar para ti. Estos son nuestros cultos semanales.</p>
      <div className="cards">
        {CULTOS.map((c) => (
          <article key={c.titulo} className="card">
            <span className="card__tag">{c.dia}</span>
            <h3>{c.titulo}</h3>
            <p>{c.texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
