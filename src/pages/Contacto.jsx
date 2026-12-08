import { useState } from 'react'
import { testimonios } from '../data/testimonios'

// Página de Contacto
function Contacto() {
  const [nombre, setNombre] = useState('')
  const [apellidos, setApellidos] = useState('')
  const [correo, setCorreo] = useState('')
  const [telefono, setTelefono] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [error, setError] = useState('')
  const [enviado, setEnviado] = useState(false)

  // Deja solo letras y espacios
  function soloLetras(texto) {
    return texto.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ ]/g, '')
  }

  // Deja solo números
  function soloNumeros(texto) {
    return texto.replace(/[^0-9]/g, '')
  }

  // Revisa los campos al enviar
  function enviar(e) {
    e.preventDefault()

    if (nombre === '' || apellidos === '' || correo === '' || telefono === '' || descripcion === '') {
      setError('Todos los campos son obligatorios.')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(correo)) {
      setError('El correo no es válido.')
      return
    }

    setError('')
    setEnviado(true)
  }

  return (
    <section>
      <h1>Contacto</h1>

      {/* Formulario o mensaje de gracias */}
      {enviado ? (
        <div className="tarjeta">
          <h2>¡Gracias, {nombre}!</h2>
          <p>Recibí tu mensaje. Pronto te responderé.</p>
        </div>
      ) : (
        <form className="formulario" onSubmit={enviar}>
          <input placeholder="Nombre" maxLength="20" value={nombre} onChange={(e) => setNombre(soloLetras(e.target.value))} />
          <input placeholder="Apellidos" maxLength="20" value={apellidos} onChange={(e) => setApellidos(soloLetras(e.target.value))} />
          <input placeholder="Correo" value={correo} onChange={(e) => setCorreo(e.target.value)} />
          <input placeholder="Teléfono" value={telefono} onChange={(e) => setTelefono(soloNumeros(e.target.value))} />
          <textarea placeholder="Descripción del proyecto" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />

          {error && <p className="error">{error}</p>}

          <button className="boton" type="submit">Enviar</button>
        </form>
      )}

      {/* Testimonios */}
      <h2>Testimonios</h2>
      <div className="grilla">
        {testimonios.map((t) => (
          <div key={t.id} className="tarjeta">
            <p>"{t.texto}"</p>
            <strong>{t.autor}</strong> - {t.lugar}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Contacto
