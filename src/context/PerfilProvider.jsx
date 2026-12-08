import { useState, useEffect } from 'react'
import PerfilContext from './PerfilContext'
import { obtenerPerfil } from '../services/api'

// Carga el perfil y lo comparte con las páginas
function PerfilProvider(props) {
  const [perfil, setPerfil] = useState(null)

  // Se ejecuta una sola vez al abrir la página
  useEffect(() => {
    obtenerPerfil().then((datos) => {
      setPerfil(datos)
    })
  }, [])

  return (
    <PerfilContext.Provider value={perfil}>
      {props.children}
    </PerfilContext.Provider>
  )
}

export default PerfilProvider
