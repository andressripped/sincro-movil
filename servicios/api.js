// Unico punto de la app que habla con la API. Las pantallas no usan fetch
// directamente: asi, si cambia la forma de llamar al servidor, se cambia aqui.

async function pedir(base, ruta, opciones = {}) {
  const respuesta = await fetch(base + ruta, {
    headers: { 'Content-Type': 'application/json' },
    ...opciones,
  });

  // La API siempre responde en JSON, incluso cuando hay error.
  let datos = {};
  try {
    datos = await respuesta.json();
  } catch (e) {
    throw new Error('El servidor respondio algo que no es JSON.');
  }

  if (!respuesta.ok) {
    throw new Error(datos.error || 'Error ' + respuesta.status);
  }
  return datos;
}

export function comprobarConexion(base) {
  return pedir(base, '/');
}

export function obtenerServicios(base, idComercio) {
  return pedir(base, `/api/comercios/${idComercio}/servicios`);
}

export function obtenerDisponibilidad(base, idProfesional, idServicio, fecha) {
  return pedir(
    base,
    `/api/profesionales/${idProfesional}/disponibilidad?id_servicio=${idServicio}&fecha=${fecha}`
  );
}

export function crearCita(base, cita) {
  return pedir(base, '/api/citas', {
    method: 'POST',
    body: JSON.stringify(cita),
  });
}

export function obtenerCitas(base, idCliente) {
  return pedir(base, `/api/clientes/${idCliente}/citas`);
}

export function cancelarCita(base, idCita) {
  return pedir(base, `/api/citas/${idCita}`, { method: 'DELETE' });
}
