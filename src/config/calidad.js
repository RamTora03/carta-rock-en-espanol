// Las perillas (misma idea que la cueva). Un número entra (el tier de la GPU), decisiones salen.
// Se decide una vez, antes del primer frame.
// Si un componente necesita una perilla, va en esta tabla, no escrita a mano.
// rack: cuántos cassettes hay en el rack del fondo (components/Rack.js).

const TABLA = [
  // tier 0 · equipo más lento del grupo (o ?gpu=0)
  { dpr: 1,    antialias: false, limiteFps: 30,   sombras: false, rack: 300 },
  // tier 1 · gráficos integrados
  { dpr: 1.25, antialias: false, limiteFps: null, sombras: false, rack: 600 },
  // tier 2 · el caso normal
  { dpr: 1.5,  antialias: true,  limiteFps: null, sombras: true,  rack: 1000 },
  // tier 3 · GPU dedicada o Apple M
  { dpr: 2,    antialias: true,  limiteFps: null, sombras: true,  rack: 1000 },
];

export function elegirCalidad(tier) {
  const fila = TABLA[tier];
  const calidad = {
    tier,
    ...fila,
    dpr: Math.min(fila.dpr, window.devicePixelRatio || 1),
  };
  console.log(`[arranque] 1 · calidad · tier ${tier}`, calidad);
  return calidad;
}
