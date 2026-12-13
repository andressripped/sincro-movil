import { StyleSheet, Text, View } from 'react-native';
import { COLORES } from '../config';

// Barra superior de la aplicacion. Se reutiliza en todas las pantallas.
export default function Encabezado({ titulo, subtitulo }) {
  return (
    <View style={estilos.caja}>
      <Text style={estilos.titulo}>{titulo}</Text>
      {subtitulo ? <Text style={estilos.subtitulo}>{subtitulo}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { paddingTop: 48, paddingBottom: 16, paddingHorizontal: 20,
          backgroundColor: COLORES.acento },
  titulo: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' },
  subtitulo: { color: '#D7EAF2', fontSize: 13, marginTop: 2 },
});
