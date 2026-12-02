import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import NavInterno from '../components/NavInterno'
import Footer from '../components/Footer'

export default function Interno() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="interno">
      <NavInterno />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
