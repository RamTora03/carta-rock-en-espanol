import * as THREE from 'three';
import { ALTO_MESA } from './Puesto.js';

// El rack del fondo: repisas llenas de cassettes, como los puestos del Chopo.
// Son cientos de cassettes, pero se dibujan en UNA sola llamada: InstancedMesh.
// Todas las copias comparten geometría y material; cada una solo guarda
// su posición/giro (una matriz) y su color.
// Cuántos se dibujan lo decide config/calidad.js (perilla "rack").

const ANCHO = 1.7;           // metros
const PROFUNDO = 0.12;
const FONDO_Z = -0.62;       // detrás de la mesa
const REPISAS = 8;
const PRIMERA = ALTO_MESA + 0.08;
const ENTRE = 0.135;         // distancia entre repisas
const LOMO = 0.0135;         // grosor de cada cajita (lo que se ve de frente)
const COLORES = ['#EDE6D3', '#E4007C', '#1F4FA8', '#6B3A21', '#ffffff', '#d9cdb0', '#141016'];

export class Rack {
  constructor({ escena, calidad }) {
    this.grupo = new THREE.Group();
    this.calidad = calidad;
    escena.add(this.grupo);

    this.crearMueble();
    this.crearCassettes(calidad.rack);
  }

  async cargar() {}
  actualizar(dt, t) {}
  redimensionar(ancho, alto) {}

  liberar() {
    this.textura.dispose();
    this.grupo.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
    this.grupo.removeFromParent();
  }

  // --- interno ---

  crearMueble() {
    const madera = new THREE.MeshStandardMaterial({ color: '#4a2a18', roughness: 0.85 });
    const tabla = new THREE.BoxGeometry(ANCHO + 0.04, 0.012, PROFUNDO);
    for (let i = 0; i < REPISAS; i++) {
      const repisa = new THREE.Mesh(tabla, madera);
      repisa.position.set(0, PRIMERA + i * ENTRE - 0.006, FONDO_Z);
      repisa.receiveShadow = true;
      this.grupo.add(repisa);
    }

    // los postes van desde el piso: el mueble se para, no flota
    const arriba = PRIMERA + REPISAS * ENTRE;
    const lado = new THREE.BoxGeometry(0.03, arriba, PROFUNDO + 0.01);
    for (const x of [-ANCHO / 2 - 0.025, ANCHO / 2 + 0.025]) {
      const poste = new THREE.Mesh(lado, madera);
      poste.position.set(x, arriba / 2, FONDO_Z);
      poste.castShadow = true;
      this.grupo.add(poste);
    }

    // abajo, un mueble cerrado (debajo de la primera repisa)
    const base = new THREE.Mesh(new THREE.BoxGeometry(ANCHO + 0.05, PRIMERA - 0.006, PROFUNDO + 0.02), madera);
    base.position.set(0, (PRIMERA - 0.006) / 2, FONDO_Z);
    base.receiveShadow = true;
    this.grupo.add(base);

    // y un tablón arriba que cierra el mueble
    const tapa = new THREE.Mesh(tabla, madera);
    tapa.position.set(0, arriba, FONDO_Z);
    this.grupo.add(tapa);

    const fondo = new THREE.Mesh(new THREE.PlaneGeometry(ANCHO + 0.05, arriba), madera);
    fondo.position.set(0, arriba / 2, FONDO_Z - PROFUNDO / 2);
    this.grupo.add(fondo);
  }

  crearCassettes(cuantos) {
    // una cajita de cassette parada, con el lomo hacia el frente
    const geometria = new THREE.BoxGeometry(LOMO, 0.108, 0.07);
    geometria.translate(0, 0.054, 0);   // el origen abajo: así "se paran" sobre la repisa

    // el lomo: una etiqueta de papel con renglones a plumón, dibujada una vez en un canvas
    this.textura = new THREE.CanvasTexture(this.dibujarLomo());
    this.textura.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshStandardMaterial({ map: this.textura, roughness: 0.6 });

    const rack = new THREE.InstancedMesh(geometria, material, cuantos);
    const m = new THREE.Matrix4();
    const pos = new THREE.Vector3();
    const giro = new THREE.Quaternion();
    const escala = new THREE.Vector3(1, 1, 1);
    const color = new THREE.Color();
    const eje = new THREE.Vector3(0, 0, 1);

    let n = 0;
    for (let r = 0; r < REPISAS && n < cuantos; r++) {
      let x = -ANCHO / 2 + LOMO;
      while (x < ANCHO / 2 - LOMO && n < cuantos) {
        // de vez en cuando un hueco, como cuando alguien ya se llevó uno
        if (Math.random() < 0.04) { x += LOMO * (2 + Math.random() * 3); continue; }
        const inclinado = Math.random() < 0.06;   // y algunos chuecos
        pos.set(x, PRIMERA + r * ENTRE, FONDO_Z + (Math.random() - 0.5) * 0.01);
        giro.setFromAxisAngle(eje, inclinado ? -0.25 : (Math.random() - 0.5) * 0.03);
        m.compose(pos, giro, escala);
        rack.setMatrixAt(n, m);
        rack.setColorAt(n, color.set(COLORES[Math.floor(Math.random() * COLORES.length)]));
        x += LOMO * (inclinado ? 2.4 : 1.02);
        n++;
      }
    }
    rack.count = n;   // por si no cupieron todos
    rack.instanceMatrix.needsUpdate = true;
    rack.instanceColor.needsUpdate = true;
    this.grupo.add(rack);
    console.log(`  · rack: ${n} cassettes en 1 llamada de dibujo`);
  }

  // El lomo de una cajita, a mano: el color de cada copia lo tiñe.
  dibujarLomo() {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 256;
    const c = canvas.getContext('2d');
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, 32, 256);
    c.fillStyle = 'rgba(20,16,22,.55)';           // "texto" a plumón
    for (let y = 40; y < 220; y += 22) c.fillRect(10, y, 12, 12 + (y % 3) * 2);
    c.fillStyle = 'rgba(20,16,22,.85)';           // bordes de la cajita
    c.fillRect(0, 0, 3, 256);
    c.fillRect(29, 0, 3, 256);
    return canvas;
  }
}
