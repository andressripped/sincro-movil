import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORES } from '../config';

// Muestra un servicio del catalogo. Al tocarlo se pasa a reservar.
export default function TarjetaServicio({ servicio, onPress, seleccionado }) {
  return (
    <Pressable
      onPress={onPress}
      style={[estilos.tarjeta, seleccionado && { borderColor: COLORES.acentoClaro }]}
    >
      <Text style={estilos.nombre}>{servicio.descripcion_servicio}</Text>
      <Text style={estilos.precio}>
        $ {servicio.precio_cop.toLocaleString('es-CO')}
      </Text>
      {servicio.profesionales ? (
        <Text style={estilos.profesionales}>Atiende: {servicio.profesionales}</Text>
      ) : (
        <Text style={estilos.profesionales}>Sin profesionales habilitados</Text>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  tarjeta: { backgroundColor: COLORES.tarjeta, borderWidth: 1.5,
             borderColor: COLORES.borde, borderRadius: 12, padding: 14, marginBottom: 10 },
  nombre: { color: COLORES.texto, fontSize: 17, fontWeight: 'bold' },
  precio: { color: COLORES.acentoClaro, fontSize: 15, marginTop: 2 },
  profesionales: { color: COLORES.textoSuave, fontSize: 13, marginTop: 6 },
});
