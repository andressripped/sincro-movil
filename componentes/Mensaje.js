import { StyleSheet, Text, View } from 'react-native';
import { COLORES } from '../config';

// Avisos de error, exito o informacion. Un solo componente para los tres casos.
export default function Mensaje({ texto, tipo = 'info' }) {
  if (!texto) return null;

  const color = { error: COLORES.error, exito: COLORES.exito, info: COLORES.borde }[tipo];

  return (
    <View style={[estilos.caja, { borderColor: color }]}>
      <Text style={estilos.texto}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { borderWidth: 1.5, borderRadius: 10, padding: 12, marginVertical: 10,
          backgroundColor: COLORES.tarjeta },
  texto: { color: COLORES.texto, fontSize: 14 },
});
