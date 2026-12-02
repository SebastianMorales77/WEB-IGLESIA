import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Cultos from '../components/Cultos'
import Eventos from '../components/Eventos'
import Contacto from '../components/Contacto'
import Footer from '../components/Footer'

export default function Publico() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Cultos />
        <Eventos />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
