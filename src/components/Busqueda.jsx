import React, { useState } from 'react'

const estilos = {
  contenedor: {
    maxWidth: '500px',
    margin: '30px auto',
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  titulo: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#1a73e8'
  },
  campo: {
    marginBottom: '15px'
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
    fontSize: '14px'
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    fontSize: '14px'
  },
  fila: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px'
  },
  boton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#1a73e8',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    marginTop: '10px'
  }
}

function Busqueda({ onBuscar }) {
  const [origen, setOrigen] = useState('BOG')
  const [destino, setDestino] = useState('MIA')
  const [fecha, setFecha] = useState('2026-05-01')
  const [pasajeros, setPasajeros] = useState(1)
  const [clase, setClase] = useState('Económica')

  function handleSubmit() {
    if (origen === destino) {
      alert('El origen y el destino no pueden ser iguales')
      return
    }
    onBuscar({ origen, destino, fecha, pasajeros, clase })
  }

  return (
    <div style={estilos.contenedor}>
      <p style={estilos.titulo}>Busca tu vuelo</p>

      <div style={estilos.fila}>
        <div style={estilos.campo}>
          <label style={estilos.label}>Origen</label>
          <select style={estilos.input} value={origen} onChange={e => setOrigen(e.target.value)}>
            <option>BOG</option>
            <option>MDE</option>
            <option>CLO</option>
            <option>CTG</option>
            <option>BAQ</option>
            <option>MIA</option>
            <option>JFK</option>
            <option>MAD</option>
          </select>
        </div>

        <div style={estilos.campo}>
          <label style={estilos.label}>Destino</label>
          <select style={estilos.input} value={destino} onChange={e => setDestino(e.target.value)}>
            <option>MIA</option>
            <option>BOG</option>
            <option>MDE</option>
            <option>CLO</option>
            <option>CTG</option>
            <option>BAQ</option>
            <option>JFK</option>
            <option>MAD</option>
          </select>
        </div>
      </div>

      <div style={estilos.fila}>
        <div style={estilos.campo}>
          <label style={estilos.label}>Fecha de salida</label>
          <input
            style={estilos.input}
            type="date"
            value={fecha}
            onChange={e => setFecha(e.target.value)}
          />
        </div>

        <div style={estilos.campo}>
          <label style={estilos.label}>Pasajeros</label>
          <input
            style={estilos.input}
            type="number"
            min="1"
            max="9"
            value={pasajeros}
            onChange={e => setPasajeros(Number(e.target.value))}
          />
        </div>
      </div>

      <div style={estilos.campo}>
        <label style={estilos.label}>Clase</label>
        <select style={estilos.input} value={clase} onChange={e => setClase(e.target.value)}>
          <option>Económica</option>
          <option>Ejecutiva</option>
          <option>Primera clase</option>
        </select>
      </div>

      <button style={estilos.boton} onClick={handleSubmit}>
        Buscar vuelos
      </button>
    </div>
  )
}

export default Busqueda