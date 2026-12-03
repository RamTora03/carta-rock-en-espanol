// Punto de entrada. Mismo orden que la cueva: llama a cada pieza y espera a que termine.
// Cada await es una fase. Lee solo los comentarios numerados.

import './style.css';
import { assets } from './config/assets.js';
import { elegirCalidad } from './config/calidad.js';
import { detectarTier } from './core/gpu.js';
import { Cargador } from './core/Cargador.js';
import { Modelos } from './core/Modelos.js';
import { Audio } from './core/Audio.js';
import { Mundo } from './core/Mundo.js';
import { Reloj } from './core/Reloj.js';
import { precalentar } from './core/Precalentar.js';
import { PantallaCarga } from './views/PantallaCarga.js';
import { Chopo } from './views/Chopo.js';
import { Postal } from './views/Postal.js';

const calidad = elegirCalidad(detectarTier());   // 1 · antes de crear nada

const telon = new PantallaCarga();                // 2 · el loader
const cargador = new Cargador(assets.criticos, telon);
cargador.reservar(1);                             // el precalentado

const mundo = new Mundo(calidad);                 // 3 · el mundo 3D
Reloj.iniciar(mundo);

const modelos = new Modelos(cargador);            //     los .glb, contados en el loader
const audio = new Audio();                        //     música y efectos, también bajo el telón
const chopo = new Chopo(mundo, calidad, modelos, audio); // 4 · la vista
await cargador.archivos();
await Promise.all([chopo.cargar(cargador), audio.cargar(cargador)]);

await precalentar(mundo, chopo.escena);           // 5 · todo a la GPU
cargador.entregar(1);                             //     → 100 %

const postal = new Postal(mundo, chopo);           //     la carta se arma detrás del telón
await telon.salir();                              // 6 · sube el telón: se ve la postal
postal.mostrar();
cargador.despues(assets.diferidos);               // 7 · lo demás, detrás

// 8 · la postal espera "Entrar" (clic o Enter); Esc regresa. Vive en views/Postal.js
