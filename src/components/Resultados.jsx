import React, { useState } from 'react'

const vuelos = [
  { id: 1, aerolinea: 'Avianca', salida: '06:15', llegada: '10:40', duracion: '4h 25m', escala: 'Directo', precio: 320 },
  { id: 2, aerolinea: 'LATAM', salida: '09:30', llegada: '18:55', duracion: '9h 25m', escala: '1 escala', precio: 218 },
  { id: 3, aerolinea: 'Copa Airlines', salida: '14:00', llegada: '20:15', duracion: '6h 15m', escala: '1 escala', precio: 265 },
  { id: 4, aerolinea: 'American Airlines', salida: '21:50', llegada: '07:10', duracion: '9h 20m', escala: '1 escala', precio: 199 },
]

const multiplicador = { 'Económica': 1, 'Ejecutiva': 2.8, 'Primera clase': 5.5 }

const estilos = {
  contenedor: { maxWidth: '500px', margin: '20px auto', padding: '0 15px' },
  titulo: { fontSize: '18px', fontWeight: 'bold', marginBottom: '5px' },
  subtitulo: { fontSize: '13px', color: '#666', marginBottom: '15px' },
  tarjeta: { backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '10px', padding: '15px', marginBottom: '12px', cursor: 'pointer' },
  tarjetaSeleccionada: { backgroundColor: 'white', border: '2px solid #1a73e8', borderRadius: '10px', padding: '15px', marginBottom: '12px', cursor: 'pointer' },
  fila: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  aerolinea: { fontSize: '13px', color: '#666', marginBottom: '8px' },
  hora: { fontSize: '20px', fontWeight: 'bold' },
  codigo: { fontSize: '12px', color: '#666' },
  info: { fontSize: '12px', color: '#666', textAlign: 'center' },
  precio: { fontSize: '20px', fontWeight: 'bold', color: '#1a73e8' },
  precioPor: { fontSize: '11px', color: '#999' },
  botonReservar: { width: '100%', padding: '10px', backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '6px', fontSize: '14px', fontWeight: 'bold', marginTop: '10px' },
  botonVolver: { backgroundColor: 'transparent', border: '1px solid #ccc', borderRadius: '6px', padding: '8px 16px', fontSize: '13px', marginBottom: '15px' }
}

function Resultados({ datos, onSeleccionar, onVolver }) {
  const [seleccionado, setSeleccionado] = useState(null)
  const mul = multiplicador[datos.clase] || 1

  return (
    <div style={estilos.contenedor}>
      <button style={estilos.botonVolver} onClick={onVolver}>← Volver</button>

      <p style={estilos.titulo}>{datos.origen} → {datos.destino}</p>
      <p style={estilos.subtitulo}>{datos.fecha} · {datos.pasajeros} pasajero(s) · {datos.clase}</p>

      {vuelos.map(vuelo => {
        const precioTotal = Math.round(vuelo.precio * mul * datos.pasajeros)
        const estaSeleccionado = seleccionado === vuelo.id

        return (
          <div
            key={vuelo.id}
            style={estaSeleccionado ? estilos.tarjetaSeleccionada : estilos.tarjeta}
            onClick={() => setSeleccionado(vuelo.id)}
          >
            <p style={estilos.aerolinea}>{vuelo.aerolinea}</p>

            <div style={estilos.fila}>
              <div>
                <p style={estilos.hora}>{vuelo.salida}</p>
                <p style={estilos.codigo}>{datos.origen}</p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <p style={estilos.info}>{vuelo.duracion}</p>
                <p style={{ fontSize: '18px' }}>✈</p>
                <p style={estilos.info}>{vuelo.escala}</p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <p style={estilos.hora}>{vuelo.llegada}</p>
                <p style={estilos.codigo}>{datos.destino}</p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <p style={estilos.precio}>${precioTotal}</p>
                <p style={estilos.precioPor}>USD total</p>
              </div>
            </div>

            {estaSeleccionado && (
              <button
                style={estilos.botonReservar}
                onClick={e => { e.stopPropagation(); onSeleccionar({ ...vuelo, precioTotal }) }}
              >
                Reservar este vuelo
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default Resultados