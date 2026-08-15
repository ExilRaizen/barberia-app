import { useState } from 'react';
import barberos from '../data/barberos.json';

function SelectorBarbero({ onSeleccionar }) {
  const [seleccionado, setSeleccionado] = useState(null);

  const elegir = (barbero) => {
    setSeleccionado(barbero.id);
    onSeleccionar(barbero);
  };

  return (
    <div style={{ marginTop: '24px' }}>
      <h2>2. Elige tu barbero</h2>
      <div style={{ display: 'flex', gap: '8px' }}>
        {barberos.map((barbero) => (
          <div
            key={barbero.id}
            onClick={() => elegir(barbero)}
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '12px 8px',
              border: seleccionado === barbero.id ? '2px solid #378ADD' : '1px solid #ccc',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            {barbero.nombre}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SelectorBarbero;