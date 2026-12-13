import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Boton from '../componentes/Boton';
import Mensaje from '../componentes/Mensaje';
import SelectorHora from '../componentes/SelectorHora';
import { COLORES } from '../config';
import { crearCita, obtenerDisponibilidad } from '../servicios/api';

const ID_CLIENTE = 1;
const ID_PROFESIONAL = 1;

// Segunda pantalla: consultar horas libres y reservar.
export default function PantallaReservar({ api, servicio, onVolver }) {
  const [fecha, setFecha] = useState(fechaDeManana());
  const [horas, setHoras] = useState([]);
  const [horaElegida, setHoraElegida] = useState('');
  const [consultado, setConsultado] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');

  async function consultar() {
    setCargando(true); setError(''); setExito(''); setHoraElegida('');
    try {
      const datos = await obtenerDisponibilidad(api, ID_PROFESIONAL, servicio.id_servicio, fecha);
      setHoras(datos.horas_disponibles);
      setConsultado(true);
    } catch (e) {
      setError(e.message);
      setHoras([]);
    } finally {
      setCargando(false);
    }
  }

  async function reservar() {
    setCargando(true); setError(''); setExito('');
    try {
      const datos = await crearCita(api, {
        id_cliente: ID_CLIENTE,
        id_profesional: ID_PROFESIONAL,
        id_servicio: servicio.id_servicio,
        fecha_reserva: fecha,
        hora_inicio: horaElegida,
      });
      setExito(`Reserva confirmada. Numero de cita ${datos.id_cita}.`);
      // La franja deja de estar libre, se quita de la lista.
      setHoras(horas.filter((h) => h !== horaElegida));
      setHoraElegida('');
    } catch (e) {
      // Aqui llega el 409 cuando otro cliente gano la franja.
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <ScrollView style={estilos.contenedor}>
      <Text style={estilos.servicio}>{servicio.descripcion_servicio}</Text>
      <Text style={estilos.precio}>
        $ {servicio.precio_cop.toLocaleString('es-CO')}
      </Text>

      <Text style={estilos.etiqueta}>Fecha (AAAA-MM-DD)</Text>
      <TextInput
        style={estilos.campo}
        value={fecha}
        onChangeText={setFecha}
        placeholder="2026-12-14"
        placeholderTextColor={COLORES.textoSuave}
      />

      <Boton texto="Ver horas disponibles" onPress={consultar} deshabilitado={cargando} />

      {cargando && <ActivityIndicator color={COLORES.acentoClaro} style={{ marginTop: 14 }} />}

      <Mensaje texto={error} tipo="error" />
      <Mensaje texto={exito} tipo="exito" />

      {consultado && !error && (
        <>
          <Text style={estilos.etiqueta}>Horas libres</Text>
          <SelectorHora horas={horas} seleccionada={horaElegida} onSeleccionar={setHoraElegida} />
        </>
      )}

      {horaElegida ? (
        <Boton texto={`Reservar a las ${horaElegida}`} onPress={reservar} deshabilitado={cargando} />
      ) : null}

      <Boton texto="Volver al catalogo" variante="secundario" onPress={onVolver} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

function fechaDeManana() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, padding: 16 },
  servicio: { color: COLORES.texto, fontSize: 20, fontWeight: 'bold' },
  precio: { color: COLORES.acentoClaro, fontSize: 16, marginBottom: 10 },
  etiqueta: { color: COLORES.textoSuave, fontSize: 13, marginTop: 14, marginBottom: 4 },
  campo: { borderWidth: 1.5, borderColor: COLORES.borde, borderRadius: 10, padding: 11,
           color: COLORES.texto, backgroundColor: COLORES.tarjeta, fontSize: 15 },
});
