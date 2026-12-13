import { StyleSheet, Text, View } from 'react-native';
import { COLORES } from '../config';
import Boton from './Boton';

// Una reserva del historial del cliente, con su boton de cancelar.
export default function TarjetaCita({ cita, onCancelar }) {
  const cancelada = cita.estado_reserva === 'CANCELADA';

  return (
    <View style={estilos.tarjeta}>
      <Text style={estilos.servicio}>{cita.descripcion_servicio}</Text>
      <Text style={estilos.linea}>{cita.nombre_comercial}</Text>
      <Text style={estilos.linea}>Profesional: {cita.nombre_empleado}</Text>
      <Text style={estilos.linea}>
        {cita.fecha_reserva} a las {cita.hora_inicio}
      </Text>
      <Text style={estilos.precio}>
        $ {cita.precio_cobrado.toLocaleString('es-CO')}
      </Text>

      <Text style={[estilos.estado, { color: cancelada ? COLORES.textoSuave : COLORES.acentoClaro }]}>
        {cita.estado_reserva}
      </Text>

      {!cancelada && (
        <Boton texto="Cancelar" variante="peligro" onPress={() => onCancelar(cita.id_cita)} />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: { backgroundColor: COLORES.tarjeta, borderWidth: 1.5, borderColor: COLORES.borde,
             borderRadius: 12, padding: 14, marginBottom: 12 },
  servicio: { color: COLORES.texto, fontSize: 17, fontWeight: 'bold' },
  linea: { color: COLORES.textoSuave, fontSize: 13, marginTop: 3 },
  precio: { color: COLORES.acentoClaro, fontSize: 15, marginTop: 6 },
  estado: { fontSize: 12, fontWeight: 'bold', marginTop: 6, letterSpacing: 1 },
});
