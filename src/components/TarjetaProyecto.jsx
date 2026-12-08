// Tarjeta con 5 datos de la labor
function TarjetaProyecto(props) {
  const proyecto = props.proyecto

  return (
    <div className="tarjeta">
      <h3>{proyecto.nombre}</h3>
      <p>Categoría: {proyecto.categoria}</p>
      <p>Empresa: {proyecto.empresa}</p>
      <p>Cargo: {proyecto.cargo}</p>
      <p>Año: {proyecto.anio}</p>
      <button className="boton" onClick={() => props.verDetalle(proyecto)}>Ver detalle</button>
    </div>
  )
}

export default TarjetaProyecto
