import { perfil } from '../data/perfil'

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
