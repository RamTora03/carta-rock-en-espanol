import gsap from 'gsap';

// La postal y la transición "Entrar".
//
// El canvas del mundo SIEMPRE ocupa toda la pantalla (lo crea Mundo.js, como en la cueva).
// En la postal solo se ve una parte: un recorte (clip-path) del tamaño de la carta.
// "Entrar" abre ese recorte hasta la pantalla completa. Es la misma escena:
// solo cambia cuánto de ella se ve y desde dónde la mira la cámara.

const RADIO = 16;   // px, esquinas redondeadas de la carta

export class Postal {
  constructor(mundo, vista) {
    this.canvas = mundo.renderer.domElement;
    this.vista = vista;
    this.adentro = false;

    // el recorte: cuánto se esconde del canvas por cada lado, en px
    this.recorte = { arriba: 0, derecha: 0, abajo: 0, izquierda: 0, radio: RADIO };

    this.crearDOM();
    this.medir();
    this.aplicarRecorte();

    // si cambia la ventana estando en la postal, el recorte sigue a la carta
    mundo.alRedimensionar(() => {
      if (!this.adentro) { this.medir(); this.aplicarRecorte(); }
    });

    this.timeline = this.crearTimeline();

    // controles: clic en el botón o Enter para entrar; ícono de carta o Esc para volver
    this.boton.addEventListener('click', () => this.entrar());
    this.botonVolver.addEventListener('click', () => this.volver());
    addEventListener('keydown', (e) => {
      if (e.code === 'Enter') this.entrar();
      if (e.code === 'Escape') this.volver();
    });
  }

  // Aparece la postal (después del telón).
  mostrar() {
    gsap.fromTo(this.el, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' });
  }

  entrar() {
    if (this.adentro) return;
    this.adentro = true;
    this.vista.despertar();   // dentro del clic: el navegador deja que empiece el audio
    // si la ventana cambió antes de entrar, la timeline vuelve a leer dónde está la carta
    if (this.timeline.progress() === 0) this.timeline.invalidate();
    this.timeline.play();
  }

  volver() {
    if (!this.adentro) return;
    this.adentro = false;
    this.vista.salir();
    this.timeline.reverse();
  }

  // --- interno ---

  crearTimeline() {
    const r = this.recorte;
    return gsap.timeline({
      paused: true,
      defaults: { ease: 'power3.inOut' },
      onReverseComplete: () => { this.medir(); this.aplicarRecorte(); },
    })
      // 1 · se van el capítulo y el botón
      .to([this.capitulo, this.boton], { autoAlpha: 0, duration: 0.3 })
      // 2 · el marco de la carta crece y se desvanece
      .to(this.marco, { autoAlpha: 0, scale: 1.08, duration: 0.6 }, '<0.1')
      // 3 · el recorte se abre hasta la pantalla completa
      .to(r, {
        arriba: 0, derecha: 0, abajo: 0, izquierda: 0, radio: 0, duration: 1.2,
        onUpdate: () => this.aplicarRecorte(),
      }, '<')
      // 4 · al mismo tiempo, la cámara se acerca al puesto (ver Chopo.colocarCamara)
      .to(this.vista, { encuadre: 1, duration: 1.2 }, '<')
      // 5 · aparece el botón de volver
      .to(this.botonVolver, { autoAlpha: 1, duration: 0.3 })
      // 6 · la vista toma el control (en el paso 3: el texto de la landing)
      .add(() => { if (this.adentro) this.vista.entrar(); });
  }

  // El recorte se calcula a partir de dónde está el marco de la carta en la página.
  medir() {
    const caja = this.marco.getBoundingClientRect();
    Object.assign(this.recorte, {
      arriba: caja.top,
      izquierda: caja.left,
      derecha: innerWidth - caja.right,
      abajo: innerHeight - caja.bottom,
      radio: RADIO,
    });
  }

  aplicarRecorte() {
    const r = this.recorte;
    this.canvas.style.clipPath =
      `inset(${r.arriba}px ${r.derecha}px ${r.abajo}px ${r.izquierda}px round ${r.radio}px)`;
  }

  crearDOM() {
    this.el = document.createElement('section');
    this.el.className = 'postal';
    this.el.innerHTML = `
      <p class="postal__capitulo">Carta Rock en español</p>
      <div class="postal__marco"></div>
      <button class="postal__entrar" type="button">Entrar</button>`;
    this.capitulo = this.el.querySelector('.postal__capitulo');
    this.marco = this.el.querySelector('.postal__marco');
    this.boton = this.el.querySelector('.postal__entrar');

    this.botonVolver = document.createElement('button');
    this.botonVolver.className = 'volver';
    this.botonVolver.type = 'button';
    this.botonVolver.setAttribute('aria-label', 'Volver a la carta');
    this.botonVolver.textContent = '▭';

    document.body.append(this.el, this.botonVolver);
  }
}
