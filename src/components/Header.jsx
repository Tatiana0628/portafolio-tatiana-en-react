import { NavLink } from 'react-router-dom'

// Menú de arriba
function Header() {
  return (
    <header className="header">
      <span className="logo">Tatiana Moreno</span>

      <nav className="menu">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/proyectos">Proyectos</NavLink>
        <NavLink to="/stack">Stack</NavLink>
        <NavLink to="/propuesta">Propuesta de valor</NavLink>
        <NavLink to="/contacto">Contacto</NavLink>
      </nav>
    </header>
  )
}

export default Header
