import { useEffect, useState } from 'react'
import { NIVELES } from '../data/escuelas'
import './Escuelas.css'

const KEY = 'lavid-escuelas-entregas'

function leerEntregas() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

const ETIQUETA = { video: 'VIDEO', pdf: 'PDF', audio: 'AUDIO', enlace: 'ENLACE' }

export default function Escuelas() {
  const [nivelId, setNivelId] = useState(NIVELES[0].id)
  const [moduloId, setModuloId] = useState(null)
  const [tab, setTab] = useState('tablon')
  const [entregas, setEntregas] = useState(leerEntregas)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(entregas))
    } catch {
      /* sin almacenamiento disponible */
    }
  }, [entregas])

  const nivel = NIVELES.find((n) => n.id === nivelId)
  const modulo = nivel.modulos.find((m) => m.id === moduloId)

  const abrirModulo = (id) => {
    setModuloId(id)
    setTab('tablon')
  }

  const alternar = (actId) => {
    const k = `${modulo.id}:${actId}`
    setEntregas((prev) => ({ ...prev, [k]: !prev[k] }))
  }

  /* ---------- VISTA MÓDULO (estilo classroom) ---------- */
  if (modulo) {
    const total = modulo.actividades.length
    const hechas = modulo.actividades.filter((a) => entregas[`${modulo.id}:${a.id}`]).length
    const pct = total ? (hechas / total) * 100 : 0

    return (
      <section id="escuelas" className="esc" style={{ '--esc-accent': nivel.color }}>
        <div className="esc__wrap">
          <button className="esc__back" onClick={() => setModuloId(null)}>
            ← Nivel {nivel.numero} · {nivel.nombre}
          </button>

          <span className="esc__badge">
            <i /> {modulo.horario}
          </span>
          <h2 className="esc__giant">{modulo.titulo}</h2>
          <p className="esc__lead">{modulo.descripcion}</p>

          <div className="esc__progress" aria-label="Progreso de actividades">
            <div style={{ width: `${pct}%` }} />
          </div>
          <small className="esc__small">
            {hechas} de {total} actividades entregadas
          </small>

          <div className="esc__tabs" role="tablist">
            {[
              ['tablon', 'Tablón'],
              ['clases', 'Clases'],
              ['personas', 'Personas'],
            ].map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                className={tab === id ? 'is-on' : ''}
                onClick={() => setTab(id)}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'tablon' && (
            <div className="esc__stack">
              {modulo.anuncios.length === 0 && <p className="esc__empty">Aún no hay anuncios.</p>}
              {modulo.anuncios.map((a, i) => (
                <article key={i} className="esc__card esc__post">
                  <div className="esc__avatar">{a.autor.replace('Líder ', '').charAt(0)}</div>
                  <div>
                    <strong>{a.autor}</strong> <span className="esc__date">{a.fecha}</span>
                    <p>{a.texto}</p>
                  </div>
                </article>
              ))}

              {total > 0 && <h3 className="esc__h3">Actividades</h3>}
              {modulo.actividades.map((a) => {
                const ok = !!entregas[`${modulo.id}:${a.id}`]
                return (
                  <label key={a.id} className={`esc__card esc__task ${ok ? 'is-done' : ''}`}>
                    <input type="checkbox" checked={ok} onChange={() => alternar(a.id)} />
                    <span>
                      {a.titulo}
                      {a.fecha && <em>{a.fecha}</em>}
                    </span>
                  </label>
                )
              })}
            </div>
          )}

          {tab === 'clases' && (
            <div className="esc__stack">
              {modulo.clases.length === 0 && <p className="esc__empty">Pronto subiremos las clases.</p>}
              {modulo.clases.map((c, i) => (
                <article key={i} className="esc__card esc__class">
                  <span className="esc__type">{ETIQUETA[c.tipo] || 'ENLACE'}</span>
                  <div>
                    <strong>{c.titulo}</strong>
                    {c.fecha && <span className="esc__date"> · {c.fecha}</span>}
                  </div>
                  {c.url ? (
                    <a className="esc__btn" href={c.url} target="_blank" rel="noreferrer">
                      Abrir
                    </a>
                  ) : (
                    <span className="esc__soon">Próximamente</span>
                  )}
                </article>
              ))}
            </div>
          )}

          {tab === 'personas' && (
            <div className="esc__stack">
              <h3 className="esc__h3">Líderes</h3>
              {modulo.lideres.map((p) => (
                <div key={p} className="esc__card esc__person">
                  <div className="esc__avatar">{p.charAt(0)}</div> {p}
                </div>
              ))}
              <h3 className="esc__h3">Participantes</h3>
              {modulo.participantes.length === 0 && <p className="esc__empty">Sin participantes aún.</p>}
              {modulo.participantes.map((p) => (
                <div key={p} className="esc__card esc__person">
                  <div className="esc__avatar esc__avatar--soft">{p.charAt(0)}</div> {p}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    )
  }

  /* ---------- VISTA GENERAL: 3 niveles + módulos ---------- */
  return (
    <section id="escuelas" className="esc" style={{ '--esc-accent': nivel.color }}>
      <div className="esc__wrap">
        <span className="esc__badge">
          <i /> Escuelas · 3 niveles
        </span>
        <h2 className="esc__giant">Escuelas.</h2>
        <p className="esc__lead">
          Permanecemos en Él. Aquí encontrarás las clases, guías y actividades de cada nivel para
          crecer en Cristo.
        </p>

        <div className="esc__levels">
          {NIVELES.map((n) => (
            <button
              key={n.id}
              className={`esc__level ${n.id === nivelId ? 'is-on' : ''}`}
              style={{ '--lv': n.color }}
              onClick={() => setNivelId(n.id)}
            >
              <span className="esc__num">{n.numero}</span>
              <strong>{n.nombre}</strong>
              <small>{n.lema}</small>
            </button>
          ))}
        </div>

        <p className="esc__levelinfo">{nivel.descripcion}</p>

        <div className="esc__grid">
          {nivel.modulos.map((m, i) => (
            <button key={m.id} className="esc__card esc__module" onClick={() => abrirModulo(m.id)}>
              <span className="esc__modnum">{String(i + 1).padStart(2, '0')}</span>
              <strong>{m.titulo}</strong>
              <p>{m.descripcion}</p>
              <small>{m.horario}</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
