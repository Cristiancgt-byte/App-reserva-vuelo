import React, { useState } from 'react'

const estilos = {
  contenedor: { maxWidth: '500px', margin: '20px auto', padding: '0 15px' },
  tarjeta: { backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '10px', padding: '20px', marginBottom: '15px' },
  titulo: { fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', color: '#1a73e8' },
  campo: { marginBottom: '12px' },
  label: { display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' },
  input: { width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px' },
  fila: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px' },
  labelGris: { fontSize: '14px', color: '#666' },
  valor: { fontSize: '14px', fontWeight: 'bold' },
  total: { fontSize: '16px', color: '#1a73e8', fontWeight: 'bold' },
  botonConfirmar: { width: '100%', padding: '13px', backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold' },
  botonVolver: { backgroundColor: 'transparent', border: '1px solid #ccc', borderRadius: '6px', padding: '8px 16px', fontSize: '13px', marginBottom: '15px' },
  exito: { textAlign: 'center', padding: '30px' },
  checkmark: { fontSize: '60px', marginBottom: '15px' },
  exitoTitulo: { fontSize: '22px', fontWeight: 'bold', marginBottom: '10px', color: '#34a853' },
  codigo: { fontSize: '28px', fontWeight: 'bold', color: '#1a73e8', letterSpacing: '4px', margin: '15px 0', padding: '15px', backgroundColor: '#e8f0fe', borderRadius: '8px' },
  botonNuevo: { marginTop: '20px', padding: '12px 30px', backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '6px', fontSize: '15px', fontWeight: 'bold' }
}

function Confirmacion({ vuelo, datos, onReiniciar }) {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [documento, setDocumento] = useState('')
  const [reservado, setReservado] = useState(false)
  const [codigo] = useState('SKY' + Math.floor(Math.random() * 100000))

  function confirmar() {
    if (!nombre || !email || !documento) {
      alert('Por favor completa todos los campos')
      return
    }
    setReservado(true)
  }

  if (reservado) {
    return (
      <div style={estilos.contenedor}>
        <div style={{ ...estilos.tarjeta, ...estilos.exito }}>
          <p style={estilos.checkmark}>✅</p>
          <p style={estilos.exitoTitulo}>¡Reserva confirmada!</p>
          <p style={{ color: '#666' }}>Tu código de reserva es:</p>
          <p style={estilos.codigo}>{codigo}</p>
          <p style={{ color: '#666', fontSize: '14px' }}>Se envió un correo a <strong>{email}</strong></p>
          <button style={estilos.botonNuevo} onClick={onReiniciar}>
            Hacer otra reserva
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={estilos.contenedor}>
      <button style={estilos.botonVolver} onClick={onReiniciar}>← Volver</button>

      <div style={estilos.tarjeta}>
        <p style={estilos.titulo}>Resumen del vuelo</p>
        <div style={estilos.fila}><span style={estilos.labelGris}>Ruta</span><span style={estilos.valor}>{datos.origen} → {datos.destino}</span></div>
        <div style={estilos.fila}><span style={estilos.labelGris}>Aerolínea</span><span style={estilos.valor}>{vuelo.aerolinea}</span></div>
        <div style={estilos.fila}><span style={estilos.labelGris}>Salida</span><span style={estilos.valor}>{vuelo.salida} - {datos.fecha}</span></div>
        <div style={estilos.fila}><span style={estilos.labelGris}>Clase</span><span style={estilos.valor}>{datos.clase}</span></div>
        <div style={estilos.fila}><span style={estilos.labelGris}>Pasajeros</span><span style={estilos.valor}>{datos.pasajeros}</span></div>
        <hr style={{ margin: '10px 0', borderColor: '#eee' }} />
        <div style={estilos.fila}><span style={estilos.labelGris}>Total</span><span style={estilos.total}>${vuelo.precioTotal} USD</span></div>
      </div>

      <div style={estilos.tarjeta}>
        <p style={estilos.titulo}>Datos del pasajero</p>
        <div style={estilos.campo}>
          <label style={estilos.label}>Nombre completo</label>
          <input style={estilos.input} type="text" placeholder="Ej: Juan Pérez" value={nombre} onChange={e => setNombre(e.target.value)} />
        </div>
        <div style={estilos.campo}>
          <label style={estilos.label}>Correo electrónico</label>
          <input style={estilos.input} type="email" placeholder="correo@ejemplo.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div style={estilos.campo}>
          <label style={estilos.label}>Número de documento</label>
          <input style={estilos.input} type="text" placeholder="Cédula o pasaporte" value={documento} onChange={e => setDocumento(e.target.value)} />
        </div>
        <button style={estilos.botonConfirmar} onClick={confirmar}>
          Confirmar reserva
        </button>
      </div>
    </div>
  )
}

export default Confirmacion