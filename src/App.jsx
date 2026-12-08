import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Inicio from './pages/Inicio'
import Proyectos from './pages/Proyectos'
import Stack from './pages/Stack'
import Contacto from './pages/Contacto'

function App() {
  return (
    <div>
      <Header />

      <main className="contenedor">
        {/* Cada ruta muestra una página */}
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/stack" element={<Stack />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
