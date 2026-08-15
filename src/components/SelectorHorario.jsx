import { useState } from 'react';
import horariosData from '../data/horarios.json';
import reservas from '../data/reservas.json';

function SelectorHorario({ barbero, fecha, onSeleccionar }) {
  const [seleccionado, setSeleccionado] = useState(null);

  if (!barbero) {
    return (
      <div style={{ marginTop: '24px' }}>
        <h2>3. Elige la hora</h2>
        <p style={{ fontSize: '13px', color: '#888' }}>Primero elige un barbero</p>
      </div>
    );
  }

  const horasOcupadas = reservas
    .filter((r) => r.barbero_id === barbero.id && r.fecha === fecha)
    .map((r) => r.hora);

  const elegir = (hora) => {
    setSeleccionado(hora);
    onSeleccionar(hora);
  };

  return (
    <div style={{ marginTop: '24px' }}>
      <h2>3. Elige la hora - {fecha}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
        {horariosData.bloques.map((hora) => {
          const ocupada = horasOcupadas.includes(hora);
          return (
            <button
              key={hora}
              disabled={ocupada}
              onClick={() => elegir(hora)}
              style={{
                padding: '8px 0',
                fontSize: '13px',
                border: seleccionado === hora ? '2px solid #378ADD' : '1px solid #ccc',
                borderRadius: '6px',
                cursor: ocupada ? 'not-allowed' : 'pointer',
                opacity: ocupada ? 0.4 : 1,
                background: ocupada ? '#eee' : 'white',
                color: ocupada ? '#222' : '#222'
              }}
            >
              {hora}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SelectorHorario;