import { useContext } from 'react'
import { Link } from 'react-router-dom'
import PerfilContext from '../context/PerfilContext'
import RedesSociales from '../components/RedesSociales'
import foto from '../assets/tatiana.png'

// Página de presentación y biografía
function Inicio() {
  const perfil = useContext(PerfilContext)

  // Mientras carga el perfil
  if (perfil === null) {
    return <p>Cargando...</p>
  }

  return (
    <section>
      {/* Banner */}
      <div className="banner">
        <img src={foto} alt="Foto de Tatiana" className="foto" />
        <div>
          <h1>Hola, soy {perfil.nombre}</h1>
          <h3>{perfil.titulo}</h3>
          <p>{perfil.descripcion}</p>

          {/* Botones */}
          <div className="botones">
            <Link to="/proyectos" className="boton">Ver proyectos</Link>
            <Link to="/contacto" className="boton">Contáctame</Link>
          </div>
        </div>
      </div>

      {/* Biografía */}
      <h2>Biografía</h2>
      <div className="grilla">
        {perfil.biografia.map((item) => (
          <div key={item.id} className="tarjeta">
            <h3>{item.titulo}</h3>
            <p>{item.texto}</p>
          </div>
        ))}
      </div>

      {/* Redes sociales */}
      <h2>Redes sociales</h2>
      <RedesSociales redes={perfil.redes} />
    </section>
  )
}

export default Inicio
