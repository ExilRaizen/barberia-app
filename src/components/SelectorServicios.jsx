import { useState } from 'react';
import servicios from '../data/servicios.json';

function SelectorServicios({ onSeleccionar }) {
  const [seleccionado, setSeleccionado] = useState(null);

  const elegir = (servicio) => {
    setSeleccionado(servicio.id);
    onSeleccionar(servicio);
  };

  return (
    <div>
      <h2>1. Elige el servicio</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {servicios.map((servicio) => (
          <div
            key={servicio.id}
            onClick={() => elegir(servicio)}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '10px 12px',
              border: seleccionado === servicio.id ? '2px solid #378ADD' : '1px solid #ccc',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            <span>{servicio.nombre}</span>
            <span>${servicio.precio.toLocaleString('es-CL')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SelectorServicios;