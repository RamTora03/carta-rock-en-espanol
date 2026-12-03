import gsap from 'gsap';
import { CANCIONES } from '../config/assets.js';

// El contenido HTML de la landing: la J-card del mixtape.
// La J-card es el papelito doblado que va dentro de la caja del cassette;
// aquí es la pieza editorial: título, para quién es, la historia y el Lado A escrito a mano.
// Chopo.js decide CUÁNDO pasa cada cosa; este archivo decide CÓMO se ve.

export class Landing {
  constructor() {
    this.grabadas = 0;
    this.orden = [];   // las canciones en el orden en que se grabaron
    this.crearDOM();
  }

  mostrar() {
    gsap.to(this.el, { autoAlpha: 1, duration: 0.3 });
    gsap.fromTo(this.el.querySelectorAll('.jcard > *'),
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', delay: 0.1 });
  }

  ocultar() {
    gsap.to(this.el, { autoAlpha: 0, duration: 0.3 });
  }

  get nombre() {
    return this.campoNombre.value.trim() || 'alguien';
  }

  // Escribe la canción en la siguiente línea del Lado A, como a mano.
  escribir(tema) {
    const li = this.lineas[this.grabadas];
    li.classList.add('grabada');
    li.querySelector('.linea__cancion').textContent = tema.cancion;
    li.querySelector('.linea__banda').textContent = `${tema.banda} · ${tema.anio}`;
    li.querySelector('.linea__dato').textContent = tema.dato;

    gsap.timeline()
      .fromTo(li.querySelector('.linea__cancion'),
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'steps(18)' })   // letra por letra, como plumón
      .fromTo(li.querySelectorAll('.linea__banda, .linea__dato'),
        { autoAlpha: 0, y: 6 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' });

    this.orden.push(tema);
    this.grabadas++;
    this.estado.textContent = this.grabadas < CANCIONES.length
      ? `● REC · ${this.grabadas} de ${CANCIONES.length} grabadas`
      : 'Lado A completo';
    this.botonCerrar.disabled = false;
  }

  // Final, parte 1: la J-card se va y aparece el espacio para la dedicatoria.
  cerrar() {
    this.formulario.querySelector('.regalo__para').textContent = this.nombre;
    gsap.timeline()
      .to(this.jcard, { x: -60, autoAlpha: 0, duration: 0.5, ease: 'power2.in' })
      .to(this.velo, { autoAlpha: 1, duration: 0.6 }, '<')
      .fromTo(this.formulario, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' });
    setTimeout(() => this.campoDedicatoria.focus(), 900);
  }

  // quién regala el cassette (si no lo escriben, queda la frase del Chopo)
  get remitente() {
    return this.campoFirma.value.trim();
  }

  get dedicatoria() {
    return this.campoDedicatoria.value.trim();
  }

  // Final, parte 2: la dedicatoria escrita y el Lado A, como el interior de la cajita.
  regalar() {
    const final = this.final;
    final.querySelector('.final__antetitulo').textContent = this.remitente
      ? `Lado A · de ${this.remitente}`
      : 'Lado A · grabado un sábado en el Chopo';
    final.querySelector('.final__para').textContent = `Para ${this.nombre}`;
    final.querySelector('.final__texto').textContent = this.dedicatoria || 'Escúchalo de principio a fin, sin adelantarle.';
    final.querySelector('.final__lista').innerHTML =
      this.orden.map((t) => `<li><span>${t.cancion}</span> — ${t.banda}</li>`).join('');

    gsap.timeline()
      .to(this.formulario, { autoAlpha: 0, y: -20, duration: 0.4, ease: 'power2.in' })
      .fromTo(final, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 })
      .fromTo(final.children, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out' }, '+=0.6');
  }

  reiniciar() {
    this.grabadas = 0;
    this.orden = [];
    for (const li of this.lineas) {
      li.classList.remove('grabada');
      li.querySelectorAll('span, p').forEach((n) => { n.textContent = ''; });
    }
    this.estado.textContent = '○ Cinta virgen · 60 minutos';
    this.botonCerrar.disabled = true;
    this.campoDedicatoria.value = '';
    this.campoFirma.value = '';
    this.contador.textContent = '0/180';
    gsap.to([this.formulario, this.final, this.velo], { autoAlpha: 0, duration: 0.4 });
    gsap.fromTo(this.jcard, { x: -60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6, delay: 0.3, ease: 'power3.out' });
  }

  crearDOM() {
    this.el = document.createElement('main');
    this.el.className = 'landing';
    this.el.innerHTML = `
      <article class="jcard">
        <p class="jcard__antetitulo">Sábado · Tianguis del Chopo</p>
        <h1 class="jcard__titulo">Lado A</h1>
        <label class="jcard__para">
          <span>Un mixtape para</span>
          <input type="text" maxlength="24" placeholder="escribe su nombre" autocomplete="off">
        </label>
        <p class="jcard__intro">
          El del puesto de los cassettes te presta su grabadora. Tienes una cinta virgen de sesenta minutos
          y seis canciones sobre la mesa para decirle algo a alguien. El orden lo decides tú: en una cinta no hay
          botón de "aleatorio".
        </p>
        <ol class="jcard__lista">
          ${CANCIONES.map(() => `
            <li class="linea">
              <span class="linea__cancion"></span>
              <span class="linea__banda"></span>
              <p class="linea__dato"></p>
            </li>`).join('')}
        </ol>
        <footer class="jcard__pie">
          <span class="jcard__estado">○ Cinta virgen · 60 minutos</span>
          <button type="button" class="jcard__cerrar" disabled>Cerrar y regalar</button>
        </footer>
        <p class="jcard__ayuda">Clic o teclas 1–6 para grabar · Espacio pausa · ← → mira el puesto · M silencio</p>
      </article>
      <div class="velo"></div>
      <section class="regalo">
        <p class="regalo__antetitulo">Antes de cerrar la cajita</p>
        <h2 class="regalo__titulo">Escríbele algo a <span class="regalo__para"></span></h2>
        <textarea class="regalo__campo" maxlength="180" rows="4"
          placeholder="Lo que le quieres decir con estas canciones…"></textarea>
        <label class="regalo__firma">
          <span>Con cariño,</span>
          <input type="text" maxlength="24" placeholder="tu nombre" autocomplete="off">
        </label>
        <div class="regalo__pie">
          <span class="regalo__contador">0/180</span>
          <button type="button" class="regalo__boton">Envolver y regalar</button>
        </div>
      </section>
      <section class="final">
        <p class="final__antetitulo">Lado A · grabado un sábado en el Chopo</p>
        <h2 class="final__para"></h2>
        <p class="final__texto"></p>
        <ol class="final__lista"></ol>
        <button type="button" class="final__otra">Grabar otro</button>
      </section>`;

    this.jcard = this.el.querySelector('.jcard');
    this.campoNombre = this.el.querySelector('input');
    this.lineas = [...this.el.querySelectorAll('.linea')];
    this.estado = this.el.querySelector('.jcard__estado');
    this.botonCerrar = this.el.querySelector('.jcard__cerrar');
    this.velo = this.el.querySelector('.velo');
    this.formulario = this.el.querySelector('.regalo');
    this.campoDedicatoria = this.el.querySelector('.regalo__campo');
    this.campoFirma = this.el.querySelector('.regalo__firma input');
    this.campoFirma.addEventListener('keydown', (e) => e.stopPropagation());
    this.contador = this.el.querySelector('.regalo__contador');
    this.botonRegalar = this.el.querySelector('.regalo__boton');
    this.final = this.el.querySelector('.final');
    this.botonOtra = this.el.querySelector('.final__otra');

    this.campoDedicatoria.addEventListener('keydown', (e) => e.stopPropagation());
    this.campoDedicatoria.addEventListener('input', () => {
      this.contador.textContent = `${this.campoDedicatoria.value.length}/180`;
    });

    // mientras escribes el nombre, las teclas no deben grabar cassettes
    this.campoNombre.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') this.campoNombre.blur();   // Enter termina de escribir el nombre
    });

    document.body.append(this.el);
  }
}
