import { Routes, Route } from 'react-router-dom'
import Navbar        from '@/components/Navbar'
import Footer        from '@/components/Footer'
import Home          from '@/pages/Home'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Fase 2: agregar rutas para blog, merch, perfil de usuario */}
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
