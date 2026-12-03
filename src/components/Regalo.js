import * as THREE from 'three';
import gsap from 'gsap';

// El final: el cassette ya grabado, al frente de la cámara, con su etiqueta escrita a mano.
// La etiqueta se dibuja en un <canvas> 2D (como escribir con plumón) y se usa como textura.
// El cassette se cuelga de la cámara: así siempre queda centrado, aunque la cámara se mueva.

const DISTANCIA = 0.27;   // metros delante de la cámara
const ANCHO_CASSETTE = 0.1;

export class Regalo {
  constructor({ camara, calidad }) {
    this.camara = camara;
    this.calidad = calidad;
    this.grupo = new THREE.Group();
    this.grupo.position.set(-0.045, -0.005, -DISTANCIA);   // un poco a la izquierda: el texto va a la derecha
    this.grupo.visible = false;
    camara.add(this.grupo);

    // una luz propia para que el cassette se vea bien aunque esté lejos del foco
    this.luz = new THREE.PointLight('#fff1dc', 1.2, 1, 1);
    this.luz.position.set(0.15, 0.15, 0.1);
    this.grupo.add(this.luz);

    this.canvas = document.createElement('canvas');
    this.canvas.width = 1024;
    this.canvas.height = 384;
    this.textura = new THREE.CanvasTexture(this.canvas);
    this.textura.colorSpace = THREE.SRGBColorSpace;
    this.textura.anisotropy = 4;
    this.tiempo = 0;
  }

  async cargar() {}

  // malla: una copia de uno de los cassettes de la mesa (Cassettes.copia)
  async mostrar(malla, nombre, remitente = '') {
    this.quitarCassette();
    await this.dibujarEtiqueta(nombre, remitente);

    // el cassette se para de frente: la etiqueta (que estaba arriba) mira a la cámara
    this.cassette = new THREE.Group();
    const caja = new THREE.Box3().setFromObject(malla);
    const tam = caja.getSize(new THREE.Vector3());
    malla.scale.multiplyScalar(ANCHO_CASSETTE / tam.x);
    const caja2 = new THREE.Box3().setFromObject(malla);
    const t2 = caja2.getSize(new THREE.Vector3());
    malla.position.sub(caja2.getCenter(new THREE.Vector3()));
    this.cassette.add(malla);

    // la etiqueta: un plano sobre la cara de arriba
    this.etiqueta = new THREE.Mesh(
      new THREE.PlaneGeometry(t2.x * 0.82, t2.z * 0.5),
      new THREE.MeshStandardMaterial({ map: this.textura, roughness: 0.9 })
    );
    this.etiqueta.rotation.x = -Math.PI / 2;
    this.etiqueta.position.set(0, t2.y / 2 + 0.0008, -t2.z * 0.14);
    this.cassette.add(this.etiqueta);

    this.cassette.rotation.x = Math.PI / 2;   // de acostado a parado, con la etiqueta hacia la cámara
    this.giro = new THREE.Group();            // este grupo es el que gira despacio
    this.giro.add(this.cassette);
    this.grupo.add(this.giro);
    this.grupo.visible = true;

    // entra desde abajo, girando, y se acomoda
    return gsap.timeline()
      .fromTo(this.giro.position, { y: -0.12 }, { y: 0, duration: 1.1, ease: 'back.out(1.4)' })
      .fromTo(this.giro.rotation, { y: -Math.PI * 1.5 }, { y: 0, duration: 1.4, ease: 'power3.out' }, '<')
      .fromTo(this.giro.scale, { x: 0.6, y: 0.6, z: 0.6 }, { x: 1, y: 1, z: 1, duration: 1.1, ease: 'power2.out' }, '<');
  }

  ocultar() {
    if (!this.giro) return;
    gsap.to(this.giro.position, {
      y: -0.15, duration: 0.5, ease: 'power2.in',
      onComplete: () => { this.grupo.visible = false; this.quitarCassette(); },
    });
  }

  actualizar(dt, t) {
    // ya acomodado, se mece despacito, como si alguien lo sostuviera
    if (this.giro && this.grupo.visible && !gsap.isTweening(this.giro.rotation)) {
      this.tiempo += dt;
      this.giro.rotation.y = Math.sin(this.tiempo * 0.6) * 0.35;
      this.giro.rotation.x = Math.sin(this.tiempo * 0.4) * 0.08;
    }
  }

  redimensionar(ancho, alto) {}

  liberar() {
    this.quitarCassette();
    this.textura.dispose();
    this.grupo.removeFromParent();
  }

  // --- interno ---

  // La etiqueta del cassette, dibujada como si fuera a mano.
  async dibujarEtiqueta(nombre, remitente) {
    await Promise.all([
      document.fonts.load('400 120px "Permanent Marker"'),
      document.fonts.load('400 60px "Bungee"'),
    ]).catch(() => {});
    const c = this.canvas.getContext('2d');
    const { width: w, height: h } = this.canvas;

    c.fillStyle = '#EDE6D3';                     // fotocopia
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#E4007C';                     // franja rosa
    c.fillRect(0, 0, w, 56);
    c.fillStyle = '#EDE6D3';
    c.font = '400 40px "Bungee", sans-serif';
    c.textBaseline = 'middle';
    c.fillText('LADO A', 28, 30);
    c.textAlign = 'right';
    c.fillText('60 MIN', w - 28, 30);

    // renglones, como los de una etiqueta de verdad
    c.strokeStyle = 'rgba(20,16,22,.25)';
    c.lineWidth = 3;
    for (const y of [200, 290]) { c.beginPath(); c.moveTo(28, y); c.lineTo(w - 28, y); c.stroke(); }

    c.textAlign = 'left';
    c.fillStyle = '#1F4FA8';                     // plumón azul
    c.font = '400 64px "Permanent Marker", cursive';
    c.fillText('para', 40, 160);
    c.font = '400 110px "Permanent Marker", cursive';
    const ancho = c.measureText(nombre).width;
    const escala = Math.min(1, (w - 260) / ancho);
    c.save();
    c.translate(220, 165);
    c.rotate(-0.03);
    c.scale(escala, escala);
    c.fillText(nombre, 0, 0);
    c.restore();

    c.fillStyle = '#6B3A21';
    c.font = '400 40px "Permanent Marker", cursive';
    // la firma de quien lo regala (o, si no firmó, dónde se grabó)
    c.font = remitente ? '400 52px "Permanent Marker", cursive' : '400 40px "Permanent Marker", cursive';
    c.fillText(remitente ? `de ${remitente}` : 'grabado un sábado en el Chopo', 40, 262);

    this.textura.needsUpdate = true;
  }

  quitarCassette() {
    if (!this.giro) return;
    this.etiqueta.geometry.dispose();
    this.etiqueta.material.dispose();
    this.giro.removeFromParent();
    this.giro = null;
    this.tiempo = 0;
  }
}
