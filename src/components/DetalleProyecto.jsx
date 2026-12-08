// Panel lateral con los 8 datos de la labor
function DetalleProyecto(props) {
  const proyecto = props.proyecto

  return (
    <aside className="panel">
      <button className="boton" onClick={props.cerrar}>Cerrar</button>
      <h2>{proyecto.nombre}</h2>
      <p>Categoría: {proyecto.categoria}</p>
      <p>Empresa: {proyecto.empresa}</p>
      <p>Cargo: {proyecto.cargo}</p>
      <p>Año: {proyecto.anio}</p>
      <p>Herramientas: {proyecto.herramientas}</p>
      <p>Descripción: {proyecto.descripcion}</p>
      <p>Ciudad: {proyecto.ciudad}</p>
    </aside>
  )
}

export default DetalleProyecto
