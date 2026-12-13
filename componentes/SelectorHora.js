import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORES } from '../config';

// Rejilla con las horas libres que devolvio la API.
export default function SelectorHora({ horas, seleccionada, onSeleccionar }) {
  if (!horas.length) {
    return <Text style={estilos.vacio}>No hay horas libres para esa fecha.</Text>;
  }

  return (
    <View style={estilos.rejilla}>
      {horas.map((hora) => {
        const activa = hora === seleccionada;
        return (
          <Pressable
            key={hora}
            onPress={() => onSeleccionar(hora)}
            style={[estilos.franja, activa && estilos.franjaActiva]}
          >
            <Text style={[estilos.texto, activa && { color: '#FFFFFF' }]}>{hora}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  rejilla: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  franja: { borderWidth: 1.5, borderColor: COLORES.borde, borderRadius: 8,
            paddingVertical: 8, paddingHorizontal: 12, margin: 4,
            backgroundColor: COLORES.tarjeta },
  franjaActiva: { backgroundColor: COLORES.acento, borderColor: COLORES.acentoClaro },
  texto: { color: COLORES.texto, fontSize: 14 },
  vacio: { color: COLORES.textoSuave, marginTop: 10, fontStyle: 'italic' },
});
