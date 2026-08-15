import { useState } from 'react';
import SelectorServicios from './components/SelectorServicios';
import SelectorBarbero from './components/SelectorBarbero';
import SelectorHorario from './components/SelectorHorario';
import FormularioReserva from './components/FormularioReserva';

function App() {
  const [servicioElegido, setServicioElegido] = useState(null);
  const [barberoElegido, setBarberoElegido] = useState(null);
  const [horaElegida, setHoraElegida] = useState(null);
  const [reservaConfirmada, setReservaConfirmada] = useState(null);

  const fecha = '2026-08-20';

  const confirmarReserva = (datosCliente) => {
    const reserva = {
      servicio: servicioElegido,
      barbero: barberoElegido,
      fecha,
      hora: horaElegida,
      ...datosCliente
    };
    console.log('Reserva confirmada:', reserva);
    setReservaConfirmada(reserva);
  };

  if (reservaConfirmada) {
    return (
      <div style={{ maxWidth: '400px', margin: '40px auto', fontFamily: 'sans-serif', textAlign: 'center' }}>
        <h2>¡Reserva confirmada!</h2>
        <p>{reservaConfirmada.servicio.nombre} con {reservaConfirmada.barbero.nombre}</p>
        <p>{reservaConfirmada.fecha} a las {reservaConfirmada.hora}</p>
        <p style={{ color: '#888', fontSize: '13px' }}>
          Te contactaremos a {reservaConfirmada.correo} si hay algún cambio
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <SelectorServicios onSeleccionar={setServicioElegido} />
      <SelectorBarbero onSeleccionar={setBarberoElegido} />
      <SelectorHorario barbero={barberoElegido} fecha={fecha} onSeleccionar={setHoraElegida} />
      <FormularioReserva
        resumen={{ servicio: servicioElegido, barbero: barberoElegido, hora: horaElegida }}
        onConfirmar={confirmarReserva}
      />
    </div>
  );
}

export default App;