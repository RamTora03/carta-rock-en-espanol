import { assets } from '../config/assets.js';


const RAMPA = 0.12;   // segundos

export class Audio {
  constructor() {
    this.ctx = new AudioContext();
    this.maestro = this.ctx.createGain();
    this.maestro.connect(this.ctx.destination);
    this.buffers = new Map();
    this.cancion = null;   // la que está sonando en el walkman
    this.fondo = null;     // el murmullo del tianguis
    this.silencio = false;
    this.despierto = false;
    this.pausadaPorUsuario = false;

    // si el usuario se va a otra ventana, se calla todo; al volver, sigue donde iba
    window.addEventListener('blur', () => {
      if (this.despierto) this.ctx.suspend();
    });
    window.addEventListener('focus', () => {
      if (this.despierto && !this.pausadaPorUsuario) this.ctx.resume();
    });
  }

  cargar(cargador) {
    const lista = Object.entries(assets.audio);
    return Promise.all(lista.map(async ([nombre, url]) => {
      cargador.reservar(1);
      try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) throw new Error(respuesta.status);
        this.buffers.set(nombre, await this.ctx.decodeAudioData(await respuesta.arrayBuffer()));
        console.log(`  · descargado: ${nombre} (audio)`);
      } catch {
        console.warn(`  · falta el audio "${nombre}" (${url}): la carta sigue sin ese sonido`);
      }
      cargador.entregar(1);
    }));
  }

  despertar() {
    this.despierto = true;
    if (this.ctx.state !== 'running') this.ctx.resume();
    this.fondo ??= this.reproducir('tianguis', { volumen: 0.25, loop: true });
  }

  // un efecto corto
  efecto(nombre, volumen = 0.8) {
    this.reproducir(nombre, { volumen });
  }

  // un pedacito de un efecto: desde un segundo dado y durante cierto tiempo.
  // Lo usa el lápiz: cada tecla suena distinto porque empieza en un lugar al azar.
  trozo(nombre, { desde = 0, dura = 0.2, volumen = 0.6 } = {}) {
    const buffer = this.buffers.get(nombre);
    if (!buffer) return;
    const inicio = desde === 'azar' ? Math.random() * Math.max(0, buffer.duration - dura) : desde;
    this.reproducir(nombre, { volumen, desde: inicio, dura });
  }

  // la canción que suena en el walkman: la anterior se va con fade
  cancionNueva(nombre) {
    this.detenerCancion();
    this.cancion = this.reproducir(nombre, { volumen: 0.9, fade: 0.6 });
    return !!this.cancion;
  }

  pausarCancion(pausar) {
    this.pausadaPorUsuario = pausar;
    if (pausar) this.ctx.suspend(); else this.ctx.resume();
  }

  detenerCancion() {
    if (!this.cancion) return;
    const { fuente, ganancia } = this.cancion;
    const ahora = this.ctx.currentTime;
    ganancia.gain.setValueAtTime(ganancia.gain.value, ahora);
    ganancia.gain.linearRampToValueAtTime(0, ahora + 0.4);
    fuente.stop(ahora + 0.45);
    this.cancion = null;
  }

  detenerTodo() {
    this.detenerCancion();
    if (this.fondo) {
      const ahora = this.ctx.currentTime;
      this.fondo.ganancia.gain.setValueAtTime(this.fondo.ganancia.gain.value, ahora);
      this.fondo.ganancia.gain.linearRampToValueAtTime(0, ahora + 0.4);
      this.fondo.fuente.stop(ahora + 0.45);
      this.fondo = null;
    }
  }

  alternarSilencio() {
    this.silencio = !this.silencio;
    const ahora = this.ctx.currentTime;
    this.maestro.gain.setValueAtTime(this.maestro.gain.value, ahora);
    this.maestro.gain.linearRampToValueAtTime(this.silencio ? 0 : 1, ahora + RAMPA);
    return this.silencio;
  }

  // --- interno ---

  reproducir(nombre, { volumen = 1, loop = false, fade = 0.02, desde = 0, dura = null } = {}) {
    const buffer = this.buffers.get(nombre);
    if (!buffer) return null;
    const fuente = this.ctx.createBufferSource();
    const ganancia = this.ctx.createGain();
    fuente.buffer = buffer;
    fuente.loop = loop;
    const ahora = this.ctx.currentTime;
    ganancia.gain.setValueAtTime(0, ahora);
    ganancia.gain.linearRampToValueAtTime(volumen, ahora + fade);
    fuente.connect(ganancia).connect(this.maestro);
    if (dura) {
      // termina con una rampa cortita: si se corta de golpe, truena
      ganancia.gain.setValueAtTime(volumen, ahora + Math.max(fade, dura - 0.05));
      ganancia.gain.linearRampToValueAtTime(0, ahora + dura);
      fuente.start(ahora, desde, dura + 0.01);
    } else {
      fuente.start(ahora, desde);
    }
    return { fuente, ganancia };
  }
}
