// Lista de redes sociales. Recibe las redes por props
function RedesSociales(props) {
  return (
    <div className="redes">
      {props.redes.map((red) => (
        <a key={red.id} href={red.url} target="_blank" className="boton">
          {red.nombre}
        </a>
      ))}
    </div>
  )
}

export default RedesSociales
