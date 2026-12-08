import { tecnologias, herramientasIA, experiencia } from '../data/stack'

// Página de Stack tecnológico
function Stack() {
  return (
    <section>
      <h1>Stack tecnológico</h1>

      {/* Tecnologías */}
      <h2>Tecnologías</h2>
      <div className="grilla">
        {tecnologias.map((t) => (
          <div key={t.id} className="tarjeta">
            <img src={t.imagen} alt={t.nombre} width="50" />
            <h3>{t.nombre}</h3>
            <p>{t.descripcion}</p>
          </div>
        ))}
      </div>

      {/* Inteligencia artificial */}
      <h2>Herramientas de inteligencia artificial</h2>
      <div className="grilla">
        {herramientasIA.map((h) => (
          <div key={h.id} className="tarjeta">
            <h3>{h.nombre}</h3>
            <p>{h.uso}</p>
          </div>
        ))}
      </div>

      {/* Línea de tiempo */}
      <h2>Experiencia laboral</h2>
      <ul className="linea-tiempo">
        {experiencia.map((e) => (
          <li key={e.id}>
            <strong>{e.periodo}</strong>
            <p>{e.cargo} - {e.empresa}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Stack
