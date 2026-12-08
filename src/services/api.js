import { perfil } from '../data/perfil'
import { proyectos } from '../data/proyectos'

// Espera medio segundo y entrega los datos, como si vinieran de internet
function esperar(datos) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(datos)
    }, 500)
  })
}

// Entrega mis datos personales
export function obtenerPerfil() {
  return esperar(perfil)
}

// Entrega mis proyectos
export function obtenerProyectos() {
  return esperar(proyectos)
}
