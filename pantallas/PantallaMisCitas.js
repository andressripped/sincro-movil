import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import Boton from '../componentes/Boton';
import Mensaje from '../componentes/Mensaje';
import TarjetaCita from '../componentes/TarjetaCita';
import { COLORES } from '../config';
import { cancelarCita, obtenerCitas } from '../servicios/api';

const ID_CLIENTE = 1;

// Tercera pantalla: historial de reservas y cancelacion.
export default function PantallaMisCitas({ api }) {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');

  async function cargar() {
    setCargando(true); setError('');
    try {
      const datos = await obtenerCitas(api, ID_CLIENTE);
      setCitas(datos.citas);
    } catch (e) {
      setError('No se pudieron cargar las citas. ' + e.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => { cargar(); }, [api]);

  async function cancelar(idCita) {
    setError(''); setAviso('');
    try {
      await cancelarCita(api, idCita);
      setAviso('Cita ' + idCita + ' cancelada.');
      cargar();
    } catch (e) {
      setError(e.message);
    }
  }

  if (cargando) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator size="large" color={COLORES.acentoClaro} />
      </View>
    );
  }

  return (
    <View style={estilos.contenedor}>
      <Mensaje texto={error} tipo="error" />
      <Mensaje texto={aviso} tipo="exito" />

      <FlatList
        data={citas}
        keyExtractor={(c) => String(c.id_cita)}
        renderItem={({ item }) => <TarjetaCita cita={item} onCancelar={cancelar} />}
        ListEmptyComponent={<Text style={estilos.vacio}>Todavia no tienes reservas.</Text>}
      />

      <Boton texto="Actualizar" variante="secundario" onPress={cargar} />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, padding: 16 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  vacio: { color: COLORES.textoSuave, fontStyle: 'italic' },
});
