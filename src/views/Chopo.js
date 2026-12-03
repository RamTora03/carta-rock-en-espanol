import * as THREE from 'three';
import { Reloj } from '../core/Reloj.js';
import { Puesto }    from '../components/Puesto.js';
import { Cassettes } from '../components/Cassettes.js';
import { Walkman }   from '../components/Walkman.js';
import { Regalo }    from '../components/Regalo.js';
import { Rack }      from '../components/Rack.js';
import { Landing }   from './Landing.js';

// La vista (equivale a Cueva.js): la directora de la escena.
// Crea los componentes, mueve la cámara y decide qué pasa con cada acción del usuario.
//
// La historia: grabas un mixtape para alguien. Eliges las canciones en el orden que quieras;
// cada una vuela al walkman, suena y se escribe a mano en la J-card (views/Landing.js).
// Al final cierras el cassette y aparece la dedicatoria.

const NOCHE = 0x141016;

// dónde está la cámara en cada encuadre; Postal.js anima "encuadre" de 0 a 1
// (medidas en metros: la mesa está a 0.75 m del piso)
const POSTAL  = { posicion: new THREE.Vector3(0, 1.3, 4.0), mira: new THREE.Vector3(0, 1.2, 0), fov: 36 };
// en la landing la cámara se acerca a la mesa y se corre a la izquierda:
// así el puesto queda a la derecha y deja espacio para la J-card
const LANDING = { posicion: new THREE.Vector3(-0.3, 1.12, 1.05), mira: new THREE.Vector3(-0.12, 0.88, 0), fov: 50 };

// cómo se mueve la cámara
const PARALLAX = { postal: 0.15, landing: 0.12 };   // giro con el mouse (rad): poquito, para que apuntar sea fácil
const GIRO_TECLAS = 0.9;                             // ← → rodean la mesa hasta ±0.9 rad (≈ 50°)
const PASO_TECLAS = 0.3;
const PISO_CAMARA = 1.0;                             // nunca más abajo de 1 m

export class Chopo {
  constructor(mundo, calidad, modelos, audio) {
    console.log('[arranque] 4 · primera vista · Chopo');
    this.mundo = mundo;
    this.escena = mundo.escena;
    this.camara = mundo.camara;
    this.audio = audio;

    this.encuadre = 0;          // 0 = postal, 1 = landing
    this.adentro = false;       // true cuando terminó "Entrar"
    this.ocupado = false;       // mientras un cassette vuela, no se puede grabar otro
    this.fase = 'grabando';     // 'grabando' → 'dedicando' → 'regalo'
    this.pausa = false;
    this.giroObjetivo = 0;      // lo cambian ← →
    this.giro = 0;
    this.mouse = new THREE.Vector2();
    this.suave = new THREE.Vector2();
    this.raycaster = new THREE.Raycaster();

    this.escena.background = new THREE.Color(NOCHE);
    this.escena.fog = new THREE.FogExp2(NOCHE, 0.12);
    if (calidad.sombras) mundo.renderer.shadowMap.enabled = true;

    this.contexto = { escena: this.escena, camara: this.camara, calidad, modelos };
    this.puesto = new Puesto(this.contexto);
    this.cassettes = new Cassettes(this.contexto);
    this.walkman = new Walkman(this.contexto);
    this.regalo = new Regalo(this.contexto);
    this.rack = new Rack(this.contexto);
    this.componentes = [this.puesto, this.rack, this.cassettes, this.walkman, this.regalo];

    this.landing = new Landing();
    this.crearUI();
    this.escuchar();

    this.actualizar = this.actualizar.bind(this);
    Reloj.agregar(this.actualizar);
    mundo.alRedimensionar((ancho, alto) => {
      for (const c of this.componentes) c.redimensionar(ancho, alto);
    });
  }

  async cargar(cargador) {
    await Promise.all(this.componentes.map((c) => c.cargar(cargador)));
    console.log(`[arranque] 4 · Chopo listo · ${this.componentes.length} componentes`);
  }

  // Lo llama Postal.js dentro del clic en "Entrar" (el navegador exige un gesto para el audio).
  despertar() {
    this.audio.despertar();
    this.audio.efecto('play');
  }

  // Lo llama Postal.js cuando termina de abrirse la carta.
  entrar() {
    this.adentro = true;
    this.landing.mostrar();
  }

  // Lo llama Postal.js al volver a la carta.
  salir() {
    this.adentro = false;
    this.cassettes.hover(null);
    this.walkman.grabando(false);
    this.audio.detenerTodo();
    this.landing.ocultar();
    if (this.fase !== 'grabando') this.grabarOtro();   // al volver a la carta, la cinta queda virgen
    document.body.style.cursor = '';
  }

  // --- lo que pasa con cada acción ---

  grabar(cassette) {
    if (!this.adentro || this.fase !== 'grabando' || this.ocupado || !cassette || cassette.userData.grabado) return;
    this.ocupado = true;
    if (this.pausa) this.alternarPausa();   // grabar quita la pausa
    const tema = cassette.userData.tema;
    this.audio.efecto('cinta');
    this.cassettes.grabar(cassette, this.walkman.ranura).then(() => {
      this.audio.cancionNueva(tema.id);
      this.walkman.grabando(true);
      this.landing.escribir(tema);
      this.audio.trozo('lapiz', { desde: 0, dura: 1.1, volumen: 0.7 });   // dura lo mismo que la animación de la letra
      this.ocupado = false;
    });
  }

  alternarPausa() {
    if (!this.adentro) return;
    this.pausa = !this.pausa;
    this.audio.pausarCancion(this.pausa);
    this.walkman.grabando(!this.pausa && this.landing.grabadas > 0);
  }

  // Final, parte 1: se acaba la grabación y toca escribir la dedicatoria.
  cerrarCassette() {
    this.fase = 'dedicando';
    this.cassettes.hover(null);
    this.audio.efecto('play');      // el "clac" de stop
    this.audio.detenerCancion();
    this.walkman.grabando(false);
    this.giroObjetivo = 0;
    this.landing.cerrar();
  }

  // Final, parte 2: el cassette sale del walkman con su etiqueta y suena la primera canción grabada.
  regalar() {
    if (this.fase !== 'dedicando') return;
    this.fase = 'regalo';
    const primero = this.landing.orden[0];
    const cassette = this.cassettes.objetos.find((c) => c.userData.tema === primero);
    this.regalo.mostrar(this.cassettes.copia(cassette), this.landing.nombre, this.landing.remitente);
    this.landing.regalar();
    this.audio.efecto('cinta');
    setTimeout(() => this.audio.cancionNueva(primero.id), 900);
  }

  grabarOtro() {
    this.fase = 'grabando';
    this.audio.detenerCancion();
    this.regalo.ocultar();
    this.cassettes.reiniciar();
    this.landing.reiniciar();
    this.giroObjetivo = 0;
  }

  // --- cada frame ---

  actualizar(dt, t) {
    this.colocarCamara(dt);

    if (this.adentro && !this.ocupado && this.fase === 'grabando') {
      const cassette = this.apuntar();
      if (this.cassettes.hover(cassette)) this.audio.efecto('clic', 0.4);
      document.body.style.cursor = cassette ? 'pointer' : '';
      this.mostrarEtiqueta(cassette);
    } else {
      this.mostrarEtiqueta(null);
    }

    for (const c of this.componentes) c.actualizar(dt, t);
  }

  liberar() {
    Reloj.quitar(this.actualizar);
    for (const c of this.componentes) c.liberar();
  }

  // --- interno ---

  apuntar() {
    this.raycaster.setFromCamera(this.mouse, this.camara);
    const golpe = this.raycaster.intersectObjects(this.cassettes.zonas, false)[0];
    return golpe ? this.cassettes.dueno(golpe.object) : null;
  }

  escuchar() {
    addEventListener('pointermove', (e) => {
      this.mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    });

    // clic en el canvas (no en la J-card ni en los botones)
    this.mundo.renderer.domElement.addEventListener('click', () => this.grabar(this.apuntar()));

    addEventListener('keydown', (e) => {
      if (!this.adentro) return;
      const n = Number(e.key);
      if (this.fase !== 'grabando') return;
      if (n >= 1 && n <= this.cassettes.objetos.length) this.grabar(this.cassettes.objetos[n - 1]);
      if (e.code === 'Space') { e.preventDefault(); this.alternarPausa(); }
      if (e.code === 'ArrowLeft')  this.giroObjetivo = Math.max(this.giroObjetivo - PASO_TECLAS, -GIRO_TECLAS);
      if (e.code === 'ArrowRight') this.giroObjetivo = Math.min(this.giroObjetivo + PASO_TECLAS, GIRO_TECLAS);
    });
    addEventListener('keydown', (e) => { if (e.code === 'KeyM') this.alternarSilencio(); });

    this.landing.botonCerrar.addEventListener('click', () => this.cerrarCassette());

    // el lápiz también suena cuando tú escribes (el nombre y la dedicatoria)
    let ultimaTecla = 0;
    const rasgueo = () => {
      const ahora = performance.now();
      if (ahora - ultimaTecla < 90) return;   // si tecleas muy rápido, no se encima
      ultimaTecla = ahora;
      this.audio.trozo('lapiz', { desde: 'azar', dura: 0.16, volumen: 0.45 });
    };
    this.landing.campoNombre.addEventListener('input', rasgueo);
    this.landing.campoDedicatoria.addEventListener('input', rasgueo);
    this.landing.campoFirma.addEventListener('input', rasgueo);
    this.landing.botonRegalar.addEventListener('click', () => this.regalar());
    this.landing.botonOtra.addEventListener('click', () => this.grabarOtro());
  }

  alternarSilencio() {
    const silencio = this.audio.alternarSilencio();
    this.botonMute.classList.toggle('apagado', silencio);
    this.botonMute.setAttribute('aria-pressed', silencio);
  }

  // La etiqueta flotante: qué canción es el cassette que tienes bajo el mouse.
  mostrarEtiqueta(cassette) {
    this.etiqueta.classList.toggle('visible', !!cassette);
    if (!cassette) return;
    const { tema } = cassette.userData;
    if (this.etiqueta.dataset.id !== tema.id) {
      this.etiqueta.dataset.id = tema.id;
      const n = this.cassettes.objetos.indexOf(cassette) + 1;
      this.etiqueta.querySelector('.etiqueta__num').textContent = n;
      this.etiqueta.querySelector('.etiqueta__cancion').textContent = tema.cancion;
      this.etiqueta.querySelector('.etiqueta__banda').textContent = `${tema.banda} · ${tema.anio}`;
    }
    // del 3D a la pantalla: la posición del cassette proyectada con la cámara
    cassette.getWorldPosition(_pantalla);
    _pantalla.y += 0.06;
    _pantalla.project(this.camara);
    const x = (_pantalla.x + 1) / 2 * innerWidth;
    const y = (1 - _pantalla.y) / 2 * innerHeight;
    this.etiqueta.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
  }

  crearUI() {
    this.etiqueta = document.createElement('div');
    this.etiqueta.className = 'etiqueta';
    this.etiqueta.innerHTML = `
      <span class="etiqueta__num"></span>
      <span class="etiqueta__cancion"></span>
      <span class="etiqueta__banda"></span>`;
    document.body.append(this.etiqueta);

    // el mute, siempre visible (también en la postal)
    this.botonMute = document.createElement('button');
    this.botonMute.className = 'mute';
    this.botonMute.type = 'button';
    this.botonMute.setAttribute('aria-label', 'Silencio (M)');
    this.botonMute.textContent = '♪';
    this.botonMute.addEventListener('click', () => this.alternarSilencio());
    document.body.append(this.botonMute);
  }

  colocarCamara(dt) {
    const suaviza = 1 - Math.exp(-4 * dt);
    this.suave.lerp(this.mouse, suaviza);
    this.giro += (this.giroObjetivo - this.giro) * (1 - Math.exp(-3 * dt));

    const e = this.encuadre;
    _pos.lerpVectors(POSTAL.posicion, LANDING.posicion, e);
    _mira.lerpVectors(POSTAL.mira, LANDING.mira, e);

    // la cámara gira alrededor de lo que mira: un poco con el mouse, más con ← →
    const parallax = THREE.MathUtils.lerp(PARALLAX.postal, PARALLAX.landing, e);
    _desde.subVectors(_pos, _mira);
    _desde.applyAxisAngle(_arriba, -this.suave.x * parallax - this.giro * e);
    _pos.copy(_mira).add(_desde);
    _pos.y += this.suave.y * parallax * 0.6;
    _pos.y = Math.max(_pos.y, PISO_CAMARA);

    this.camara.position.copy(_pos);
    this.camara.fov = THREE.MathUtils.lerp(POSTAL.fov, LANDING.fov, e);
    this.camara.updateProjectionMatrix();
    this.camara.lookAt(_mira);
  }
}

const _pos = new THREE.Vector3();
const _mira = new THREE.Vector3();
const _desde = new THREE.Vector3();
const _arriba = new THREE.Vector3(0, 1, 0);
const _pantalla = new THREE.Vector3();
