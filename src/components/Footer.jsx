import { useContext } from 'react'
import PerfilContext from '../context/PerfilContext'

// Pie de página con un resumen
function Footer() {
  const perfil = useContext(PerfilContext)

  // Mientras carga el perfil no se muestra nada
  if (perfil === null) {
    return null
  }

  return (
    <footer className="footer">
      <p><strong>{perfil.nombre}</strong></p>
      <p>{perfil.titulo}</p>
      <p>{perfil.ciudad} · {perfil.correo}</p>
    </footer>
  )
}

export default Footer
