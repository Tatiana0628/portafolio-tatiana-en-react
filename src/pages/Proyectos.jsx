import { useState, useEffect } from 'react'
import { obtenerProyectos } from '../services/api'
import { categorias } from '../data/proyectos'
import TarjetaProyecto from '../components/TarjetaProyecto'
import DetalleProyecto from '../components/DetalleProyecto'

// Página de proyectos
function Proyectos() {
  const [proyectos, setProyectos] = useState([])
  const [lista, setLista] = useState([])
  const [pagina, setPagina] = useState(1)
  const [seleccionado, setSeleccionado] = useState(null)
  const [categoria, setCategoria] = useState('')
  const [texto, setTexto] = useState('')

  // Carga los proyectos una vez
  useEffect(() => {
    obtenerProyectos().then((datos) => {
      setProyectos(datos)
      setLista(datos)
    })
  }, [])

  // Filtra por categoría y por nombre
  function filtrar() {
    const resultado = proyectos.filter((p) =>
      (categoria === '' || p.categoria === categoria) &&
      p.nombre.toLowerCase().includes(texto.toLowerCase())
    )
    setLista(resultado)
    setPagina(1)
  }

  // Quita los filtros
  function limpiar() {
    setCategoria('')
    setTexto('')
    setLista(proyectos)
    setPagina(1)
  }

  // 10 labores por página
  const visibles = lista.slice((pagina - 1) * 10, pagina * 10)
  const totalPaginas = Math.ceil(lista.length / 10)

  return (
    <section>
      <h1>Proyectos y labores</h1>
      <p>Labores que he realizado en mis trabajos.</p>

      {/* Filtros */}
      <div className="filtros">
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Todas</option>
          {categorias.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input placeholder="Buscar por nombre" value={texto} onChange={(e) => setTexto(e.target.value)} />
        <button className="boton" onClick={filtrar}>Filtrar</button>
        <button className="boton" onClick={limpiar}>Limpiar</button>
      </div>

      {/* Tarjetas */}
      <div className="grilla">
        {visibles.map((p) => (
          <TarjetaProyecto key={p.id} proyecto={p} verDetalle={setSeleccionado} />
        ))}
      </div>

      {/* Paginación */}
      <div className="filtros">
        <button className="boton" onClick={() => setPagina(pagina - 1)} disabled={pagina === 1}>Anterior</button>
        <span>Página {pagina} de {totalPaginas}</span>
        <button className="boton" onClick={() => setPagina(pagina + 1)} disabled={pagina >= totalPaginas}>Siguiente</button>
      </div>

      {/* Detalle */}
      {seleccionado && <DetalleProyecto proyecto={seleccionado} cerrar={() => setSeleccionado(null)} />}
    </section>
  )
}

export default Proyectos
