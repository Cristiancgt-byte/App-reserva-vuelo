import React, { useState } from 'react'
import Busqueda from './components/Busqueda'
import Resultados from './components/Resultados'
import Confirmacion from './components/Confirmacion'

function App() {
  const [pantalla, setPantalla] = useState('busqueda')
  const [datosBusqueda, setDatosBusqueda] = useState(null)
  const [vueloSeleccionado, setVueloSeleccionado] = useState(null)

  function buscar(datos) {
    setDatosBusqueda(datos)
    setPantalla('resultados')
  }

  function seleccionar(vuelo) {
    setVueloSeleccionado(vuelo)
    setPantalla('confirmacion')
  }

  function reiniciar() {
    setPantalla('busqueda')
    setDatosBusqueda(null)
    setVueloSeleccionado(null)
  }

  return (
    <div>
      <h1>✈ SkyBook - Reserva de Vuelos</h1>

      {pantalla === 'busqueda' && (
        <Busqueda onBuscar={buscar} />
      )}

      {pantalla === 'resultados' && (
        <Resultados
          datos={datosBusqueda}
          onSeleccionar={seleccionar}
          onVolver={() => setPantalla('busqueda')}
        />
      )}

      {pantalla === 'confirmacion' && (
        <Confirmacion
          vuelo={vueloSeleccionado}
          datos={datosBusqueda}
          onReiniciar={reiniciar}
        />
      )}
    </div>
  )
}

export default App