import { useState } from 'react';
import { Pressable, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import Encabezado from './componentes/Encabezado';
import PantallaConfiguracion from './pantallas/PantallaConfiguracion';
import PantallaMisCitas from './pantallas/PantallaMisCitas';
import PantallaReservar from './pantallas/PantallaReservar';
import PantallaServicios from './pantallas/PantallaServicios';
import { API_POR_DEFECTO, COLORES } from './config';

// Modulo movil de Sincro. Consume la misma API REST que usa la version web,
// que es justamente la idea de tener los servicios separados del front.
//
// La navegacion se resuelve con un estado y no con una libreria externa,
// porque solo hay cuatro pantallas y no vale la pena cargar una dependencia.
export default function App() {
  const [pantalla, setPantalla] = useState('servicios');
  const [servicioElegido, setServicioElegido] = useState(null);
  const [api, setApi] = useState(API_POR_DEFECTO);

  function irAReservar(servicio) {
    setServicioElegido(servicio);
    setPantalla('reservar');
  }

  return (
    <SafeAreaView style={estilos.app}>
      <StatusBar barStyle="light-content" backgroundColor={COLORES.acento} />
      <Encabezado titulo="Sincro" subtitulo="Reservas en tiempo real" />

      <View style={estilos.pestanas}>
        <Pestana texto="Servicios" activa={pantalla === 'servicios' || pantalla === 'reservar'}
                 onPress={() => setPantalla('servicios')} />
        <Pestana texto="Mis citas" activa={pantalla === 'citas'}
                 onPress={() => setPantalla('citas')} />
        <Pestana texto="Ajustes" activa={pantalla === 'ajustes'}
                 onPress={() => setPantalla('ajustes')} />
      </View>

      <View style={estilos.cuerpo}>
        {pantalla === 'servicios' && (
          <PantallaServicios api={api} onReservar={irAReservar} />
        )}
        {pantalla === 'reservar' && servicioElegido && (
          <PantallaReservar api={api} servicio={servicioElegido}
                            onVolver={() => setPantalla('servicios')} />
        )}
        {pantalla === 'citas' && <PantallaMisCitas api={api} />}
        {pantalla === 'ajustes' && (
          <PantallaConfiguracion api={api} onGuardar={(nueva) => {
            setApi(nueva);
            setPantalla('servicios');
          }} />
        )}
      </View>
    </SafeAreaView>
  );
}

function Pestana({ texto, activa, onPress }) {
  return (
    <Pressable onPress={onPress} style={[estilos.pestana, activa && estilos.pestanaActiva]}>
      <Text style={[estilos.textoPestana, activa && { color: COLORES.texto }]}>{texto}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  app: { flex: 1, backgroundColor: COLORES.fondo },
  pestanas: { flexDirection: 'row', backgroundColor: COLORES.tarjeta },
  pestana: { flex: 1, paddingVertical: 12, alignItems: 'center',
             borderBottomWidth: 3, borderBottomColor: 'transparent' },
  pestanaActiva: { borderBottomColor: COLORES.acentoClaro },
  textoPestana: { color: COLORES.textoSuave, fontSize: 14, fontWeight: 'bold' },
  cuerpo: { flex: 1 },
});
