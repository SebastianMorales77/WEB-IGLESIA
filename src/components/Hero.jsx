const words = ['Fe', 'Comunidad', 'Propósito', 'Jóvenes', 'Adoración', 'Amor']
const track = [...words, ...words, ...words, ...words]

export default function Hero() {
    return (
        <section className="hero" id="inicio">
            <div className="badge" aria-hidden="true">
                <svg viewBox="0 0 130 130">
                    <defs>
                        <path id="c" d="M65,65 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
                    </defs>
                    <text>
                        <textPath href="#c">permanece en él · permanece en él ·</textPath>
                    </text>
                </svg>
            </div>

            <span className="tag"><b></b> Iglesia cristiana · Domingos</span>
            <h1>
                <span>LA</span>
                <span className="out">VID.</span>
            </h1>

            <div className="sub">
                <p className="verse">
                    Un lugar para conectar con Dios, crecer en comunidad y encontrar tu propósito. Ven como eres.
                    <em>Juan 15:5 — Yo soy la vid, ustedes los sarmientos.</em>
                </p>
                <div className="cta">
                    <a href="#reuniones" className="btn solid">Únete este domingo</a>
                    <a href="#nosotros" className="btn ghost">Conócenos</a>
                </div>
            </div>

            <div className="marquee" aria-hidden="true">
                <div className="track">
                    {track.map((w, i) => <span key={i}>{w}</span>)}
                </div>
            </div>
        </section>
    )
}