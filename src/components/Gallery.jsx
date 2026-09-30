import { useEffect, useRef } from 'react'

const photos = [
    { cls: 'p1', src: 'public/img/lavid1.jpeg', alt: 'Congregación reunida durante el noveno aniversario de La Vid', caption: '9° Aniversario' },
    { cls: 'p2', src: 'public/img/lavid2.jpeg', alt: 'Pastor predicando en La Vid', caption: 'Palabra' },
    { cls: 'p3', src: 'public/img/lavid3.jpeg', alt: 'Personas de todas las edades en una reunión de La Vid', caption: 'Comunidad' },
]

export default function Gallery() {
    const ref = useRef(null)

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('in')
                        io.unobserve(e.target)
                    }
                }),
            { threshold: 0.15 }
        )
        ref.current.querySelectorAll('.rv').forEach((el) => io.observe(el))
        return () => io.disconnect()
    }, [])

    return (
        <section className="gal" id="nosotros" ref={ref}>
            <span className="lbl">Nosotros</span>
            <h2>Así vivimos <span className="out">la fe.</span></h2>

            <div className="grid">
                {photos.map((p) => (
                    <figure key={p.cls} className={`ph ${p.cls} rv`}>
                        <img src={p.src} alt={p.alt} />
                        <figcaption>{p.caption}</figcaption>
                    </figure>
                ))}

                <div className="txt rv">
                    <div className="big">9 años<small>caminando juntos</small></div>
                    <div>
                        <p>Una familia de todas las edades que se reúne a adorar, aprender y crecer unida. Ven como eres, aquí hay un lugar para ti.</p>
                        <a href="#reuniones" className="btn solid">Planea tu visita</a>
                    </div>
                </div>
            </div>
        </section>
    )
}