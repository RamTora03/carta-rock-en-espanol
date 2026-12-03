// Qué se descarga y cuándo (igual que en la cueva).
// - criticos / diferidos: texturas (esta carta no usa por ahora).
// - modelos: los .glb, se esperan bajo el telón (core/Modelos.js).
// - audio: canciones y efectos, se esperan bajo el telón (core/Audio.js).
//   Si un archivo todavía no existe, la carta sigue funcionando en silencio.

const base = import.meta.env.BASE_URL;

export const assets = {
  criticos: [],
  diferidos: [],
  modelos: {
    carpa:    `${base}models/carpa.glb`,      // toldo del puesto (material rosa, hecho en C4D)
    cassette: `${base}models/cassette.glb`,   // trae 6 cassettes: uno por canción
    walkman:  `${base}models/walkman.glb`,
  },
  audio: {
    // fragmentos de 20–30 s, uno por cassette (mismo id que en CANCIONES)
    fobia:    `${base}audio/fobia.mp3`,
    maldita:  `${base}audio/maldita.mp3`,
    tacvba:   `${base}audio/tacvba.mp3`,
    soda:     `${base}audio/soda.mp3`,
    zoe:      `${base}audio/zoe.mp3`,
    caifanes: `${base}audio/caifanes.mp3`,
    // efectos
    play:     `${base}audio/sfx-play.mp3`,       // botón del walkman
    clic:     `${base}audio/sfx-clic.mp3`,       // pasar el mouse sobre un cassette
    cinta:    `${base}audio/sfx-cinta.mp3`,      // cassette entrando al walkman
    lapiz:    `${base}audio/sfx-lapiz.mp3`,      // escribir a mano en la J-card
    tianguis: `${base}audio/tianguis.mp3`,       // murmullo de fondo (loop)
  },
};

// Las seis canciones que se pueden grabar en el mixtape.
// El orden de la mesa no importa: el orden del Lado A lo decide quien graba.
// Los datos curiosos están escritos con nuestras palabras (fuentes en CREDITOS.md).
export const CANCIONES = [
  {
    id: 'fobia', banda: 'Fobia', cancion: 'Veneno vil', disco: 'Amor chiquito', anio: 1995,
    dato: 'El bajista de Fobia, El Cha!, también es el diseñador gráfico de la banda y es famoso por tocar disfrazado de vaca.',
  },
  {
    id: 'maldita', banda: 'Maldita Vecindad', cancion: 'Kumbala', disco: 'El circo', anio: 1991,
    dato: 'Por años circuló la leyenda de que Kumbala la escribió Juan Gabriel. Falso: la compuso la banda entera, imaginando los salones de baile de los años 40 y metiéndole danzón.',
  },
  {
    id: 'tacvba', banda: 'Café Tacvba', cancion: 'Aviéntame', disco: 'Amores perros', anio: 2000,
    dato: 'Su video lo dirigió Alejandro González Iñárritu como una historia extra de Amores perros. Hay quien la escucha como la despedida de un perro abandonado.',
  },
  {
    id: 'soda', banda: 'Soda Stereo', cancion: 'Corazón delator', disco: 'Doble vida', anio: 1988,
    dato: 'Está inspirada en el cuento de terror de Edgar Allan Poe, y la grabaron en Nueva York con Carlos Alomar, el guitarrista de David Bowie, a quien Cerati conoció de pura casualidad en una tienda de instrumentos.',
  },
  {
    id: 'zoe', banda: 'Zoé', cancion: 'Soñé', disco: 'Rocanlover', anio: 2003,
    dato: 'Martha Higareda cuenta que León Larregui la escribió después de ver Amarte duele (2002), la película donde ella actúa y en cuyo soundtrack salió la canción.',
  },
  {
    id: 'caifanes', banda: 'Caifanes', cancion: 'Mátenme porque me muero', disco: 'Caifanes', anio: 1988,
    dato: 'Diego Herrera, de Caifanes, la oyó por primera vez en la radio manejando su vocho rojo por Circuito Interior. El título recuerda a la película de Tin Tán de 1951 que se llama igual.',
  },
];
