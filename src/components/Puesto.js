import * as THREE from 'three';

// El puesto del tianguis: la carpa (modelo), la mesa con mantel y el foco colgante.
// La mesa y el foco se hacen con código: son cajas, cilindros y una esfera.
// Medidas en metros (como en la vida real): la mesa mide 1.8 × 0.8 y está a 75 cm del piso.

export const ALTO_MESA = 0.75;

export class Puesto {
  constructor({ escena, calidad, modelos }) {
    this.grupo = new THREE.Group();
    this.calidad = calidad;
    this.modelos = modelos;
    escena.add(this.grupo);

    this.crearPiso();
    this.crearLonas();
    this.crearMesa();
    this.crearFoco();
  }

  async cargar() {
    const carpa = await this.modelos.pedir('carpa');
    // la carpa viene flotando (sus patas terminan a 1.16 m): se escala y se baja al piso
    carpa.scale.setScalar(1.5);   // ≈ 2.6 m de alto, como un toldo de tianguis
    const caja = new THREE.Box3().setFromObject(carpa);
    carpa.position.y -= caja.min.y;
    carpa.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
    this.grupo.add(carpa);
  }

  actualizar(dt, t) {
    // el foco titila apenas, como foco de tianguis
    const titileo = Math.sin(t * 17) * 0.04 + Math.sin(t * 3.1) * 0.03;
    this.luz.intensity = this.intensidad * (1 + titileo);
  }

  redimensionar(ancho, alto) {}

  liberar() {
    this.texturaLona.dispose();
    this.grupo.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose?.(); });
    this.grupo.removeFromParent();
  }

  // --- piezas ---

  crearPiso() {
    const piso = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.MeshStandardMaterial({ color: '#2a2228', roughness: 0.95 })
    );
    piso.rotation.x = -Math.PI / 2;
    piso.receiveShadow = true;
    this.grupo.add(piso);
  }

  // El puesto se cierra con lonas rayadas, atrás y a los lados, como en el tianguis.
  // La textura de rayas se dibuja en un canvas: no hay que descargar nada.
  crearLonas() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 8;
    const c = canvas.getContext('2d');
    c.fillStyle = '#1F4FA8';                 // lona azul
    c.fillRect(0, 0, 256, 8);
    c.fillStyle = '#163a7d';                 // y su raya más oscura
    for (let x = 0; x < 256; x += 64) c.fillRect(x, 0, 32, 8);
    this.texturaLona = new THREE.CanvasTexture(canvas);
    this.texturaLona.colorSpace = THREE.SRGBColorSpace;
    this.texturaLona.wrapS = THREE.RepeatWrapping;

    const lona = (ancho, alto, rayas) => {
      const t = this.texturaLona.clone();
      t.repeat.set(rayas, 1);
      t.needsUpdate = true;
      return new THREE.Mesh(
        new THREE.PlaneGeometry(ancho, alto),
        new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide })
      );
    };

    const ALTO = 2.4;
    const atras = lona(3.4, ALTO, 7);
    atras.position.set(0, ALTO / 2, -0.82);
    atras.receiveShadow = true;
    this.grupo.add(atras);

    for (const lado of [-1, 1]) {
      const costado = lona(1.5, ALTO, 3);
      costado.rotation.y = lado * Math.PI / 2;
      costado.position.set(lado * 1.7, ALTO / 2, -0.07);
      costado.receiveShadow = true;
      this.grupo.add(costado);
    }
  }

  crearMesa() {
    const madera = new THREE.MeshStandardMaterial({ color: '#6B3A21', roughness: 0.8 });   // cinta magnética
    const mantel = new THREE.MeshStandardMaterial({ color: '#EDE6D3', roughness: 0.9 });   // fotocopia

    const tablon = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.04, 0.8), madera);
    tablon.position.y = ALTO_MESA - 0.02;
    tablon.receiveShadow = true;

    // el mantel cae un poco por el frente
    const tela = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.005, 0.84), mantel);
    tela.position.y = ALTO_MESA + 0.002;
    tela.receiveShadow = true;
    const caida = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.25, 0.005), mantel);
    caida.position.set(0, ALTO_MESA - 0.12, 0.42);

    this.grupo.add(tablon, tela, caida);
    for (const x of [-0.85, 0.85]) {
      for (const z of [-0.35, 0.35]) {
        const pata = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, ALTO_MESA), madera);
        pata.position.set(x, ALTO_MESA / 2, z);
        this.grupo.add(pata);
      }
    }
  }

  crearFoco() {
    const ALTO = 1.45;    // dónde cuelga el foco (70 cm sobre la mesa)
    const TECHO = 2.35;  // de dónde sale el cable, bajo la carpa
    const cable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.004, TECHO - ALTO),
      new THREE.MeshBasicMaterial({ color: '#111111' })
    );
    cable.position.y = (TECHO + ALTO) / 2;

    const socket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.022, 0.05),
      new THREE.MeshStandardMaterial({ color: '#222222', roughness: 0.5 })
    );
    socket.position.y = ALTO + 0.05;

    const foco = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 24, 16),
      new THREE.MeshStandardMaterial({ color: '#FFF3D6', emissive: '#FFD9A0', emissiveIntensity: 8 })
    );
    foco.position.y = ALTO;

    // la luz real que ilumina la mesa
    this.intensidad = 3.5;
    this.luz = new THREE.PointLight('#FFD9A0', this.intensidad, 8, 1.6);
    this.luz.position.y = ALTO - 0.05;
    if (this.calidad.sombras) {
      this.luz.castShadow = true;
      this.luz.shadow.mapSize.set(1024, 1024);
      this.luz.shadow.bias = -0.002;
    }

    // relleno frío desde arriba, para que lo lejano no quede negro
    const ambiente = new THREE.HemisphereLight('#3a5aa8', '#141016', 0.9);
    // y una luz suave de frente, como la de los puestos de al lado
    const frente = new THREE.DirectionalLight('#ffc8e0', 0.6);
    frente.position.set(-1, 1.2, 3);

    this.grupo.add(cable, socket, foco, this.luz, ambiente, frente);
  }
}
