import * as THREE from 'three';
import gsap from 'gsap';
import { ALTO_MESA } from './Puesto.js';
import { arreglarTransparencia } from './Cassettes.js';

// El walkman, parado sobre la mesa a la derecha. Ahí "caen" los cassettes.
// Tiene un foquito rojo de REC que se prende mientras graba y vibra un poco al sonar.
// El modelo mide 2 unidades de alto; un walkman real mide unos 12 cm.

const ALTO_REAL = 0.14;

export class Walkman {
  constructor({ escena, calidad, modelos }) {
    this.grupo = new THREE.Group();
    this.calidad = calidad;
    this.modelos = modelos;
    escena.add(this.grupo);
    this.grupo.position.set(0.62, ALTO_MESA, 0.12);
    this.grupo.rotation.y = -0.3;   // con la tapa abierta, girado hacia el centro de la mesa

    this.sonando = false;
    this.rec = new THREE.Mesh(
      new THREE.SphereGeometry(0.006, 12, 8),
      new THREE.MeshStandardMaterial({ color: '#330000', emissive: '#ff1a1a', emissiveIntensity: 0 })
    );
    this.rec.position.set(-0.03, ALTO_REAL + 0.006, 0.02);
    this.grupo.add(this.rec);
  }

  grabando(si) {
    this.sonando = si;
    gsap.to(this.rec.material, { emissiveIntensity: si ? 6 : 0, duration: 0.3 });
  }

  async cargar() {
    const modelo = await this.modelos.pedir('walkman');
    arreglarTransparencia(modelo);   // el walkman tiene el mismo problema
    const caja = new THREE.Box3().setFromObject(modelo);
    const alto = caja.max.y - caja.min.y;
    modelo.scale.setScalar(ALTO_REAL / alto);
    // apoyado sobre la mesa (su base en y = 0 del grupo)
    const caja2 = new THREE.Box3().setFromObject(modelo);
    modelo.position.y -= caja2.min.y;
    modelo.traverse((o) => { if (o.isMesh) o.castShadow = this.calidad.sombras; });
    this.grupo.add(modelo);
  }

  // hacia dónde vuelan los cassettes
  get ranura() {
    return this.grupo.position.clone().add(new THREE.Vector3(0, ALTO_REAL, 0));
  }

  actualizar(dt, t) {
    // vibra apenitas mientras suena, y el foquito REC parpadea
    this.grupo.rotation.z = this.sonando ? Math.sin(t * 50) * 0.004 : 0;
    if (this.sonando) this.rec.visible = Math.sin(t * 6) > -0.3;
    else this.rec.visible = true;
  }

  redimensionar(ancho, alto) {}

  liberar() {
    this.grupo.traverse((o) => { o.geometry?.dispose(); });
    this.rec.material.dispose();
    this.grupo.removeFromParent();
  }
}
