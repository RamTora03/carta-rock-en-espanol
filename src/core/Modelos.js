import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { assets } from '../config/assets.js';

// Carga los modelos .glb. El Cargador de la cueva solo sabe de texturas,
// así que este archivo lo complementa SIN modificarlo:
// por cada modelo aparta un pedazo del loader (reservar) y lo entrega al llegar.
// Así el telón no sube hasta que estén todos los modelos.

export class Modelos {
  constructor(cargador) {
    this.cargador = cargador;
    this.lector = new GLTFLoader();
    this.pedidos = new Map();   // nombre → promesa (si dos componentes piden el mismo, se descarga una vez)
  }

  // Devuelve una promesa con la escena del .glb. Los componentes la piden en cargar().
  pedir(nombre) {
    if (!this.pedidos.has(nombre)) {
      const url = assets.modelos[nombre];
      this.cargador.reservar(1);
      const promesa = this.lector.loadAsync(url).then((gltf) => {
        console.log(`  · descargado: ${nombre}.glb`);
        this.cargador.entregar(1);
        return gltf.scene;
      });
      this.pedidos.set(nombre, promesa);
    }
    return this.pedidos.get(nombre);
  }
}
