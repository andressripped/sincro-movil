import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORES } from '../config';

// Boton reutilizable. La variante cambia el color segun lo que hace.
export default function Boton({ texto, onPress, variante = 'principal', deshabilitado }) {
  const fondo = {
    principal: COLORES.acento,
    secundario: COLORES.borde,
    peligro: COLORES.error,
  }[variante];

  return (
    <Pressable
      onPress={onPress}
      disabled={deshabilitado}
      style={({ pressed }) => [
        estilos.boton,
        { backgroundColor: fondo, opacity: deshabilitado ? 0.4 : pressed ? 0.75 : 1 },
      ]}
    >
      <Text style={estilos.texto}>{texto}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: { paddingVertical: 12, paddingHorizontal: 18, borderRadius: 10,
           alignItems: 'center', marginTop: 10 },
  texto: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
});
