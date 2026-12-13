import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import Boton from '../componentes/Boton';
import Mensaje from '../componentes/Mensaje';
import TarjetaServicio from '../componentes/TarjetaServicio';
import { COLORES } from '../config';
import { obtenerServicios } from '../servicios/api';

const ID_COMERCIO = 1;

// Primera pantalla: el catalogo que ve el cliente al abrir la app.
export default function PantallaServicios({ api, onReservar }) {
  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  async function cargar() {
    setCargando(true);
    setError('');
    try {
      const datos = await obtenerServicios(api, ID_COMERCIO);
      setServicios(datos.servicios);
    } catch (e) {
      setError('No se pudo conectar con la API en ' + api + '. ' + e.message);
    } finally {
      setCargando(false);
    }
  }

  // Se vuelve a cargar si cambia la direccion de la API.
  useEffect(() => { cargar(); }, [api]);

  if (cargando) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator size="large" color={COLORES.acentoClaro} />
        <Text style={estilos.cargando}>Consultando el catalogo...</Text>
      </View>
    );
  }

  return (
    <View style={estilos.contenedor}>
      <Mensaje texto={error} tipo="error" />
      {error ? <Boton texto="Reintentar" onPress={cargar} /> : null}

      <FlatList
        data={servicios}
        keyExtractor={(s) => String(s.id_servicio)}
        renderItem={({ item }) => (
          <TarjetaServicio servicio={item} onPress={() => onReservar(item)} />
        )}
        ListEmptyComponent={
          !error ? <Text style={estilos.vacio}>Este comercio no tiene servicios.</Text> : null
        }
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, padding: 16 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  cargando: { color: COLORES.textoSuave, marginTop: 10 },
  vacio: { color: COLORES.textoSuave, fontStyle: 'italic' },
});
