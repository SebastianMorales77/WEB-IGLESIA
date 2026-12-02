import { Routes, Route, Navigate } from 'react-router-dom'
import Publico from './pages/Publico'
import Interno from './pages/Interno'
import Escuelas from './components/Escuelas'
import Ministerios from './components/Ministerios'
import Ministerio from './components/Ministerio'

export default function App() {
  return (
    <Routes>
      {/* Sitio público */}
      <Route path="/" element={<Publico />} />

      {/* Zona interna */}
      <Route path="/interno" element={<Interno />}>
        <Route index element={<Navigate to="escuelas" replace />} />
        <Route path="escuelas" element={<Escuelas />} />
        <Route path="ministerios" element={<Ministerios />} />
        <Route path="ministerios/:id" element={<Ministerio />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
