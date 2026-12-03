import * as THREE from 'three';


export class Plantilla {
  constructor({ escena, calidad }) {
    this.grupo = new THREE.Group();   
    this.calidad = calidad;
    escena.add(this.grupo);
  }

  async cargar(cargador) {}           
  actualizar(dt, t) {}               
  redimensionar(ancho, alto) {}       

  liberar() {                         // geometrías, materiales,
    this.grupo.removeFromParent();    // texturas y listeners
  }
}
