import * as THREE from 'three';
import gsap from 'gsap';
import { CANCIONES } from '../config/assets.js';
import { ALTO_MESA } from './Puesto.js';

// Los seis cassettes sobre la mesa, uno por canción.
// cassette.glb trae 6 cassettes juntos; aquí se separan para poder tocarlos uno por uno.
// - zonas: cajas invisibles que la vista usa para el raycasting.
// - Cada cassette guarda su canción en userData.tema.
// - hover(cassette): lo levanta un poco (feedback de que se puede tocar).
// - grabar(cassette, destino): vuela al walkman; ya no se puede volver a grabar.

export class Cassettes {
  constructor({ escena, calidad, modelos }) {
    this.grupo = new THREE.Group();
    this.calidad = calidad;
    this.modelos = modelos;
    this.objetos = [];   // los cassettes (se mueven)
    this.zonas = [];     // una caja invisible por cassette, fija: es lo que toca el rayo del mouse
    escena.add(this.grupo);
  }

  async cargar() {
    const modelo = await this.modelos.pedir('cassette');
    modelo.updateMatrixWorld(true);
    arreglarTransparencia(modelo);

    // junta las 6 mallas del archivo
    const mallas = [];
    modelo.traverse((o) => { if (o.isMesh) mallas.push(o); });

    mallas.slice(0, CANCIONES.length).forEach((malla, i) => {
      // una copia de la malla, con la posición que tenía dentro del archivo…
      const copia = malla.clone();
      malla.matrixWorld.decompose(copia.position, copia.quaternion, copia.scale);
      copia.castShadow = this.calidad.sombras;

      // …centrada dentro de su propio grupo, para poder moverla y girarla desde su centro
      const centro = new THREE.Box3().setFromObject(copia).getCenter(new THREE.Vector3());
      copia.position.sub(centro);
      const cassette = new THREE.Group();
      cassette.add(copia);

      // en fila sobre la mesa, al frente, cada uno un poco chueco
      cassette.position.set(-0.3 + i * 0.14, ALTO_MESA + 0.01, 0.22 + (i % 2) * 0.03);
      cassette.rotation.y = [-0.12, 0.08, -0.05, 0.15, -0.1, 0.06][i];
      cassette.userData = {
        tema: CANCIONES[i], yBase: cassette.position.y, giro: cassette.rotation.y,
        inicio: { x: cassette.position.x, y: cassette.position.y, z: cassette.position.z }, grabado: false,
      };

      this.grupo.add(cassette);
      this.objetos.push(cassette);

      // la zona para apuntar no se mueve cuando el cassette se levanta,
      // así el mouse no "pierde" el cassette (y es un poco más grande: más fácil de atinar)
      const zona = new THREE.Mesh(_cajaZona, _invisible);
      zona.position.copy(cassette.position);
      zona.rotation.copy(cassette.rotation);
      zona.userData.cassette = cassette;
      this.grupo.add(zona);
      this.zonas.push(zona);
    });
  }

  // Devuelve el cassette de una zona tocada por el rayo (o null si ya se grabó).
  dueno(zona) {
    const cassette = zona?.userData.cassette;
    return cassette && !cassette.userData.grabado ? cassette : null;
  }

  // Levanta el cassette que está bajo el mouse. Devuelve true si cambió (para el sonido).
  hover(cassette) {
    if (cassette === this.encima) return false;
    if (this.encima && !this.encima.userData.grabado) {
      gsap.to(this.encima.position, { y: this.encima.userData.yBase, duration: 0.25, ease: 'power2.out' });
    }
    if (cassette) {
      gsap.to(cassette.position, { y: cassette.userData.yBase + 0.035, duration: 0.25, ease: 'power2.out' });
    }
    this.encima = cassette;
    return !!cassette;
  }

  // El cassette vuela en arco hasta la ranura del walkman y "entra".
  grabar(cassette, destino) {
    cassette.userData.grabado = true;
    if (this.encima === cassette) this.encima = null;
    return gsap.timeline()
      .to(cassette.position, { y: '+=0.15', duration: 0.3, ease: 'power2.out' })
      .to(cassette.rotation, { x: -Math.PI / 2, y: 0, duration: 0.45, ease: 'power2.inOut' }, '<')
      .to(cassette.position, { x: destino.x, z: destino.z, duration: 0.6, ease: 'power2.inOut' })
      .to(cassette.position, { y: destino.y, duration: 0.6, ease: 'back.in(1.4)' }, '<')
      .to(cassette.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.2, ease: 'power2.in' });
  }

  // Una copia del cassette (solo la malla, sin grupo ni animaciones): la usa el Regalo.
  copia(cassette) {
    const malla = cassette.children[0].clone();
    malla.position.set(0, 0, 0);
    malla.scale.set(1, 1, 1);
    malla.quaternion.copy(cassette.children[0].quaternion);
    malla.scale.copy(cassette.children[0].scale);
    return malla;
  }

  // Todos regresan a la mesa (para "Grabar otro").
  reiniciar() {
    this.objetos.forEach((c, i) => {
      c.userData.grabado = false;
      gsap.to(c.scale, { x: 1, y: 1, z: 1, duration: 0.4, delay: i * 0.06, ease: 'back.out(2)' });
      gsap.to(c.position, { ...c.userData.inicio, duration: 0.6, delay: i * 0.06, ease: 'power3.out' });
      gsap.to(c.rotation, { x: 0, y: c.userData.giro, duration: 0.6, delay: i * 0.06 });
    });
  }

  actualizar(dt, t) {}
  redimensionar(ancho, alto) {}

  liberar() {
    _cajaZona.dispose();
    _invisible.dispose();
    this.grupo.traverse((o) => { o.geometry?.dispose(); });
    this.grupo.removeFromParent();
  }
}

// Algunos cassettes son de plástico transparente. En el archivo original eso se hacía con
// un efecto de vidrio (transmission) que pesa mucho; al quitarlo quedó como "transparente
// de dos caras", y three.js no sabe qué cara dibujar primero: el cassette se ve fantasma.
// Solución: material opaco que solo recorta los píxeles casi invisibles (alphaTest).
// Así cada píxel sabe qué tiene enfrente y se ve nítido (además es más ligero).
// compartidas por las 6 zonas
const _cajaZona = new THREE.BoxGeometry(0.13, 0.07, 0.09);
const _invisible = new THREE.MeshBasicMaterial({ visible: false });

export function arreglarTransparencia(modelo) {
  modelo.traverse((o) => {
    if (!o.isMesh || !o.material.transparent) return;
    o.material.transparent = false;
    o.material.alphaTest = 0.9;   // el plástico transparente se recorta: se ven los carretes
    o.material.depthWrite = true;
  });
}

