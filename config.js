// Direccion donde responde la API de Sincro.
//
// Al correr la APK en un telefono real, "localhost" apunta al propio telefono y
// no al computador, por eso aqui va la IP del computador dentro de la red wifi
// (se averigua con ipconfig). Desde la pantalla de Configuracion de la app se
// puede cambiar sin recompilar.
export const API_POR_DEFECTO = 'http://192.168.100.35:5000';

export const COLORES = {
  fondo: '#0F172A',
  tarjeta: '#1E293B',
  borde: '#334155',
  texto: '#F1F5F9',
  textoSuave: '#94A3B8',
  acento: '#1C7293',
  acentoClaro: '#4EA8C4',
  error: '#B91C1C',
  exito: '#15803D',
};
