import { useState } from 'react';

function FormularioReserva({ resumen, onConfirmar }) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [comentario, setComentario] = useState('');
  const [error, setError] = useState('');

  const listo = resumen.servicio && resumen.barbero && resumen.hora;

  const confirmar = () => {
    if (!nombre.trim() || !telefono.trim() || !correo.trim()) {
      setError('Completa nombre, teléfono y correo');
      return;
    }
    setError('');
    onConfirmar({ nombre, telefono, correo, comentario });
  };

  if (!listo) {
    return (
      <div style={{ marginTop: '24px' }}>
        <h2>4. Tus datos</h2>
        <p style={{ fontSize: '13px', color: '#888' }}>
          Completa los pasos anteriores primero
        </p>
      </div>
    );
  }

  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '8px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '14px',
    boxSizing: 'border-box'
  };

  return (
    <div style={{ marginTop: '24px' }}>
      <h2>4. Tus datos</h2>
      <input
        style={inputStyle}
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        style={inputStyle}
        placeholder="Teléfono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
      />
      <input
        style={inputStyle}
        placeholder="Correo"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
      />
      <input
        style={inputStyle}
        placeholder="Comentario (opcional)"
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
      />

      {error && <p style={{ color: '#e24b4a', fontSize: '13px' }}>{error}</p>}

      <button
        onClick={confirmar}
        style={{
          width: '100%',
          padding: '12px',
          fontSize: '14px',
          fontWeight: 'bold',
          background: '#378ADD',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer'
        }}
      >
        Confirmar reserva
      </button>
    </div>
  );
}

export default FormularioReserva;