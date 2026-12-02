import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MINISTERIOS } from '../data/ministerios'
import { esFutura, ordenar, partes } from '../utils/fechas'
import './Ministerios.css'

const TABS = [
  ['programacion', 'Programación'],
  ['equipo', 'Equipo'],
  ['anuncios', 'Anuncios'],
  ['recursos', 'Recursos'],
]
const TIPO = { pdf: 'PDF', video: 'VIDEO', audio: 'AUDIO', enlace: 'ENLACE' }

export default function Ministerio() {
  const { id } = useParams()
  const m = MINISTERIOS.find((x) => x.id === id)
  const [tab, setTab] = useState('programacion')
  const [persona, setPersona] = useState('')

  if (!m) {
    return (
      <section className="min"><div className="min__wrap">
        <p className="min__lead">Ministerio no encontrado.</p>
        <Link to="/interno/ministerios" className="min__back">← Ministerios</Link>
      </div></section>
    )
  }

  const proximas = m.programacion
    .filter((p) => esFutura(p.fecha))
    .sort(ordenar)
    .filter((p) => !persona || p.turnos.some((t) => t.nombre === persona))

  return (
    <section className="min">
      <div className="min__wrap">
        <Link to="/interno/ministerios" className="min__back">← Ministerios</Link>

        <span className="min__badge"><i /> Ministerio · Líder: {m.lider}</span>
        <h2 className="min__giant min__giant--accent">{m.nombre}</h2>
        <p className="min__lead">{m.texto}</p>

        <div className="min__tabs" role="tablist">
          {TABS.map(([k, label]) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'is-on' : ''} onClick={() => setTab(k)}>
              {label}
            </button>
          ))}
        </div>

        {tab === 'programacion' && (
          <div className="min__stack">
            {m.equipo.length > 0 && (
              <label className="min__filter">
                Ver turnos de:
                <select value={persona} onChange={(e) => setPersona(e.target.value)}>
                  <option value="">Todo el equipo</option>
                  {m.equipo.map((p) => <option key={p.nombre} value={p.nombre}>{p.nombre}</option>)}
                </select>
              </label>
            )}
            {proximas.length === 0 && <p className="min__empty">No hay turnos programados.</p>}
            {proximas.map((p, i) => {
              const f = partes(p.fecha)
              return (
                <article key={p.fecha + p.evento} className={`min__turn ${i === 0 ? 'is-next' : ''}`}>
                  <div className="min__date">
                    <b>{f.dia}</b><small>{f.mes}</small>
                  </div>
                  <div className="min__turnbody">
                    {i === 0 && <span className="min__next">Próximo turno</span>}
                    <h3>{p.evento}</h3>
                    <p>{p.hora}</p>
                    <div className="min__chips">
                      {p.turnos.map((t) => (
                        <span key={t.nombre + t.rol} className={t.nombre === persona ? 'is-me' : ''}>
                          {t.nombre} · {t.rol}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {tab === 'equipo' && (
          <div className="min__stack">
            {m.equipo.length === 0 && <p className="min__empty">Aún no hay equipo registrado.</p>}
            {m.equipo.map((p) => (
              <div key={p.nombre} className="min__row">
                <div className="min__avatar">{p.nombre.charAt(0)}</div>
                <strong>{p.nombre}</strong>
                <span>{p.rol}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'anuncios' && (
          <div className="min__stack">
            {m.anuncios.length === 0 && <p className="min__empty">Sin anuncios por ahora.</p>}
            {m.anuncios.map((a, i) => (
              <div key={i} className="min__row min__row--post">
                <div className="min__avatar">{m.nombre.charAt(0)}</div>
                <div><strong>{m.nombre}</strong> <span>{a.fecha}</span><p>{a.texto}</p></div>
              </div>
            ))}
          </div>
        )}

        {tab === 'recursos' && (
          <div className="min__stack">
            {m.recursos.length === 0 && <p className="min__empty">Aún no hay recursos.</p>}
            {m.recursos.map((r) => (
              <div key={r.titulo} className="min__row">
                <span className="min__type">{TIPO[r.tipo] || 'ENLACE'}</span>
                <strong>{r.titulo}</strong>
                {r.url
                  ? <a className="min__open" href={r.url} target="_blank" rel="noreferrer">Abrir</a>
                  : <span>Próximamente</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
