import { Link } from 'react-router-dom'
import { MINISTERIOS } from '../data/ministerios'
import './Ministerios.css'

export default function Ministerios() {
  return (
    <section className="min">
      <div className="min__wrap">
        <span className="min__badge"><i /> Ministerios</span>
        <h2 className="min__giant">Servimos <span>a Cristo.</span></h2>
        <p className="min__lead">
          Cada ministerio es una rama que permanece en la Vid. Entra al tuyo para ver tu
          programación, tu equipo, anuncios y recursos.
        </p>

        <div className="min__grid">
          {MINISTERIOS.map((m, i) => (
            <Link key={m.id} to={`/interno/ministerios/${m.id}`} className="min__card">
              <span className="min__num">{String(i + 1).padStart(2, '0')}</span>
              <div className="min__icon" aria-hidden="true">{m.icono}</div>
              <h3>{m.nombre}</h3>
              <p>{m.texto}</p>
              <small>Líder: {m.lider}</small>
              <span className="min__go">Entrar →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
