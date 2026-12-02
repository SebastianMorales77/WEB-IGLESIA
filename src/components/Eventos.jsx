import { EVENTOS } from '../data/eventos'
import { esFutura, ordenar, partes } from '../utils/fechas'

export default function Eventos() {
  const lista = EVENTOS.filter((e) => esFutura(e.fecha)).sort(ordenar)

  return (
    <section id="eventos" className="sec">
      <span className="badge"><i /> Agenda</span>
      <h2 className="giant">Eventos <span className="out">especiales.</span></h2>
      <p className="lead">Lo que viene en La Vid. Marca la fecha e invita a alguien.</p>

      <div className="eventos">
        {lista.length === 0 && <p className="lead">Pronto publicaremos nuevos eventos.</p>}
        {lista.map((e) => {
          const f = partes(e.fecha)
          return (
            <article key={e.fecha + e.titulo} className="ev">
              <div>
                <div className="ev__dia">{f.dia}</div>
                <small>{f.mes} {f.anio}</small>
              </div>
              <div>
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </div>
              <span className="chip">{e.etiqueta}</span>
            </article>
          )
        })}
      </div>
    </section>
  )
}
