import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import Boton from '../componentes/Boton';
import Mensaje from '../componentes/Mensaje';
import { COLORES } from '../config';
import { comprobarConexion } from '../servicios/api';

// Pantalla de ajustes: permite apuntar la app a otra direccion de la API
// sin tener que compilar la APK de nuevo.
export default function PantallaConfiguracion({ api, onGuardar }) {
  const [texto, setTexto] = useState(api);
  const [estado, setEstado] = useState('');
  const [tipo, setTipo] = useState('info');

  async function probar() {
    setEstado('Probando...'); setTipo('info');
    try {
      const datos = await comprobarConexion(texto.trim());
      setEstado('Conexion correcta. ' + (datos.estado || ''));
      setTipo('exito');
    } catch (e) {
      setEstado('No respondio. ' + e.message);
      setTipo('error');
    }
  }

  return (
    <ScrollView style={estilos.contenedor}>
      <Text style={estilos.ayuda}>
        Direccion de la API de Sincro. En un telefono real debe ser la IP del
        computador dentro de la red wifi, no localhost, porque localhost apunta
        al propio telefono.
      </Text>

      <TextInput
        style={estilos.campo}
        value={texto}
        onChangeText={setTexto}
        autoCapitalize="none"
        placeholder="http://192.168.1.10:5000"
        placeholderTextColor={COLORES.textoSuave}
      />

      <Boton texto="Probar conexion" variante="secundario" onPress={probar} />
      <Boton texto="Guardar" onPress={() => onGuardar(texto.trim())} />

      <Mensaje texto={estado} tipo={tipo} />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, padding: 16 },
  ayuda: { color: COLORES.textoSuave, fontSize: 13, marginBottom: 12, lineHeight: 19 },
  campo: { borderWidth: 1.5, borderColor: COLORES.borde, borderRadius: 10, padding: 11,
           color: COLORES.texto, backgroundColor: COLORES.tarjeta, fontSize: 15 },
});
