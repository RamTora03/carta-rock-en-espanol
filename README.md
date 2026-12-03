# Carta Rock en español — *Lado A*

## 1. Mi carta en una frase

> **Mi carta es rock en español, y quien la abra va a grabar un mixtape para alguien en un puesto del Tianguis del Chopo.**

---

## 2. Ficha de la carta

| | |
|---|---|
| **Género** | Rock en español: del boom de finales de los 80 a la generación de los 2000 |
| **Concepto** | *Lado A*: un sábado en el Tianguis Cultural del Chopo (CDMX), el del puesto de cassettes te presta su grabadora. Grabas un mixtape para alguien: eliges las canciones y su orden, y la J-card escrita a mano es el regalo. |
| **Desafío** | Ninguno. Me enfoco en cumplir completos los requisitos mínimos. |

### Qué lo hace reconocible

- **El idioma como postura.** En los 60 y 70 mucho rock latinoamericano se cantaba en inglés o eran covers. El rock en español afirma que el rock también se canta aquí, en español.
- **Fusión con lo local.** Mezcla rock con ska, cumbia, son, tango o folclor: Maldita Vecindad mezcla ska con sonidos de mariachi en "Kumbala", y Caifanes tuvo uno de sus primeros éxitos con una cumbia cubana.
- ***Rock en tu idioma* (1986–1990).** Campaña de BMG Ariola que juntó bandas de México, España y Argentina en compilados y llevó el género a la radio y a la televisión.
- **El Chopo.** El tianguis sabatino nació el 4 de octubre de 1980 en el Museo Universitario del Chopo (UNAM) como un mercado para intercambiar discos y revistas. Hoy es Patrimonio Cultural Inmaterial de la CDMX (2023).
- **Cultura material.** Cassettes grabados a mano con su J-card escrita con plumón, walkman, fanzines fotocopiados, lonas de colores y rótulos pintados.
- **Bandas de referencia** (se usan fragmentos de sus canciones con fines escolares; no se usan sus logos ni portadas): Fobia, Maldita Vecindad, Café Tacvba, Soda Stereo, Zoé y Caifanes.

### Historia de la landing (2–3 líneas)

Un sábado en el Chopo, el del puesto de cassettes te presta su grabadora. Tienes una cinta virgen y seis canciones para decirle algo a alguien: escribes su nombre, grabas en el orden que tú decides y cierras el cassette con una dedicatoria.

**Por qué la lista es parte de la historia:** un mixtape *es* su tracklist escrito a mano. Aquí no se buscan objetos escondidos: todas las canciones están a la vista, lo que importa es para quién grabas y en qué orden. Cada canción se escribe en la J-card con un dato curioso, como las notas que uno le escribe a alguien al regalarle un cassette.

---

## 3. Sistema visual

### Paleta

| Muestra | Nombre | HEX | De dónde sale |
|---|---|---|---|
| ![](https://placehold.co/24x24/141016/141016.png) | Noche de hoyo fonqui | `#141016` | Los conciertos clandestinos en bodegas y salones de los 70 y 80: oscuridad con un solo foco |
| ![](https://placehold.co/24x24/EDE6D3/EDE6D3.png) | Fotocopia | `#EDE6D3` | El papel amarillento de los fanzines y volantes fotocopiados |
| ![](https://placehold.co/24x24/E4007C/E4007C.png) | Lona rosa mexicano | `#E4007C` | Las lonas de plástico de los tianguis y el rosa mexicano |
| ![](https://placehold.co/24x24/1F4FA8/1F4FA8.png) | Lona azul | `#1F4FA8` | La otra lona típica de tianguis; contrasta con el rosa |
| ![](https://placehold.co/24x24/6B3A21/6B3A21.png) | Cinta magnética | `#6B3A21` | El café óxido de la cinta del cassette |

### Tipografía (Google Fonts)

| Uso | Familia | De dónde sale |
|---|---|---|
| Títulos ("LADO A", capítulo, botón) | **Bungee** | Diseñada a partir de los rótulos y letreros urbanos. Remite a la rotulación de los puestos. |
| Etiquetas, tracklist, J-card | **Permanent Marker** | Imita el plumón con el que se rotulaban a mano los cassettes grabados. |
| Texto de las notas e interfaz | **Special Elite** | Imita la máquina de escribir gastada de los fanzines fotocopiados. |

---

## 4. Storyboard

Dibujado a mano. Imágenes en [`/storyboard`](./storyboard): un archivo por cuadro y la hoja completa en `storyboard-completo.jpg`.

| 1 · Postal | 2 · "Entrar" | 3 · Landing |
|---|---|---|
| ![](storyboard/01-postal.jpg) | ![](storyboard/02-entrar.jpg) | ![](storyboard/03-landing.jpg) |

| | **Se ve** | **El usuario** | **Suena** |
|---|---|---|---|
| **1. Postal** | Carta vertical con el puesto adentro: lona rosa, foco, seis cassettes y el walkman. Arriba va el capítulo y abajo "Entrar". | Mueve el mouse y la cámara se inclina un poco. Hace clic en "Entrar" o presiona Enter. | Silencio. El audio ya está precargado, pero el navegador espera el clic. |
| **2. "Entrar"** | La carta crece hasta salir del marco y pasa de 2:3 a pantalla completa. El capítulo y el botón se desvanecen. | Solo mira; la transición dura unos 1.2 s. | El "clac" de play del walkman y el siseo de la cinta. Después entran la guitarra de fondo y el murmullo del tianguis. |
| **3. Landing** | El puesto a la derecha y, a la izquierda, la J-card del mixtape: "Lado A", para quién es, la historia y seis líneas vacías. | Escribe el nombre de alguien y graba las canciones en el orden que quiera; cada una vuela al walkman y se escribe a mano con su dato curioso. Al final escribe una dedicatoria y el cassette aparece al frente con su etiqueta, listo para regalar. | La canción que se está grabando, el murmullo del tianguis y un efecto por acción (clic de plástico, cassette entrando, botón de play). |

---

## 5. Interacción

**Mouse**
- **Mover el mouse:** la cámara se inclina un poco, como si te asomaras al puesto.
- **Pasar sobre un cassette:** el cassette se levanta de la mesa, el cursor cambia y suena un clic de plástico.
- **Clic en un cassette:** vuela al walkman, se prende el foquito de REC, suena la canción y se escribe a mano en la siguiente línea de la J-card con su dato curioso.
- **Escribir en "Un mixtape para…":** el nombre de la persona a quien le regalas el cassette.
- **Clic en "Cerrar y regalar":** se acaba la grabación y aparece una hoja para escribirle una dedicatoria a esa persona.
- **Clic en "Envolver y regalar":** el cassette sale del walkman al frente, en 3D, con su etiqueta escrita a mano ("Lado A · para…"), suena la primera canción que grabaste y a un lado aparecen la dedicatoria y la lista, como el interior de la cajita.
- **Clic en "Grabar otro":** los cassettes regresan a la mesa y la cinta queda virgen otra vez.
- **Clic en ♪ / ▭:** silencio / volver a la carta.

**Teclado**
- **Enter:** entrar a la carta.
- **1 a 6:** grabar el cassette con ese número (de izquierda a derecha).
- **Espacio:** pausa / sigue la grabación.
- **← / →:** rodear la mesa con la cámara.
- **M:** silencio.
- **Esc:** volver a la carta.

---

## 6. Lista tentativa de assets

### Modelos (Cinema 4D → glTF `.glb`)
- `puesto.glb`: estructura del puesto con lona, postes y mesa
- `cassette.glb`: cassette low poly; se clona seis veces, una por canción
- `walkman.glb`: walkman con tapa
- Utilería opcional: caja de cassettes, bocina pequeña, fanzines planos y foco colgante

### Texturas
- `etiquetas.png`: atlas con las 6 J-cards dibujadas a mano, una por banda, con el nombre escrito (sin logos)
- `lona.jpg`: plástico de lona con arrugas
- `fotocopia.jpg`: textura de papel fotocopiado para los fanzines

### Música

| Cassette | Banda | Canción | Disco · año |
|---|---|---|---|
| 1 | Fobia | Veneno vil | *Amor chiquito* · 1995 |
| 2 | Maldita Vecindad | Kumbala | *El circo* · 1991 |
| 3 | Café Tacvba | Aviéntame | *Amores perros* (banda sonora) · 2000 |
| 4 | Soda Stereo | Corazón delator | *Doble vida* · 1988 |
| 5 | Zoé | Soñé (versión de estudio, no la del MTV Unplugged) | *Rocanlover* · 2003 |
| 6 | Caifanes | Mátenme porque me muero | *Caifanes* · 1988 |

- Fragmentos cortos de canciones originales de las bandas, uno por cassette, con uso escolar y sin fines de lucro. Cada canción se acredita en `CREDITOS.md`.

### SFX (Freesound, CC0 / CC-BY) — en `public/audio/`
- `sfx-play.mp3`, `sfx-clic.mp3`, `sfx-cinta.mp3`, `tianguis.mp3` (loop)

- Play del walkman ("clac")
- Siseo de cinta (al entrar)
- Cassette entrando
- Cinta rebobinando
- Clic de plástico (hover)
- Murmullo de tianguis (loop)

---

## 7. Repositorio

Sigue la estructura de **La cueva (S13)**. `core/` está copiado tal cual.

### Cómo correrlo

```bash
npm install
npm run dev
```

Abre `localhost:5173`. Con `?gpu=0` en la URL se simula el equipo más lento.

### Dónde vive cada cosa

- `src/main.js`: el orden del arranque.
- `src/config/`: `assets.js` (modelos, audio y las 6 canciones con sus datos) y `calidad.js` (perillas por equipo).
- `src/core/`: lo de la cueva, más `Modelos.js` (los .glb) y `Audio.js` (sonido y mute).
- `src/views/`: `PantallaCarga.js` (telón), `Postal.js` (carta y "Entrar"), `Chopo.js` (cámara e interacción), `Landing.js` (la J-card y el final en HTML).
- `src/components/`: `Puesto.js`, `Rack.js`, `Cassettes.js`, `Walkman.js` y `Regalo.js`.

### Extra: instancias

El rack del fondo tiene cientos de cajitas de cassette dibujadas en **una sola llamada** con `InstancedMesh` (`components/Rack.js`): todas comparten geometría y material, y cada una solo guarda su posición y su color. Cuántas se dibujan depende del equipo (`rack` en `config/calidad.js`): 300 en el más lento, 1000 en uno rápido.


---

## 8. Bitácora de IA

Usé Claude (IA de Anthropic) durante todo el proyecto. Las decisiones de historia, canciones, modelos y sonidos fueron mías; buena parte del código lo escribió la IA a partir de lo que le pedía, y lo revisé y ajusté con ella.

| Fecha | Qué consulté | Qué acepté | Qué descarté y por qué |
|---|---|---|---|
| 25/11/2026 | Verificación de datos históricos (*Rock en tu idioma*, El Chopo) | Las fechas de la campaña y del tianguis, que usé en la ficha | — |
| 25/11/2026 | Estructura del repo a partir de la cueva | Copiar `core/` tal cual y agregar componentes en cubos | Una primera versión con demasiado código para la etapa 1: solo pedían la estructura |
| 01/12/2026 | Plan de la etapa 2 y código base (paso 1) | Ir paso a paso: base, postal y "Entrar", modelos, landing | La mesa que descargué (licencia Sketchfab Standard, no se puede redistribuir) y el foco ahorrador (no era de la época); los hicimos con código |
| 01/12/2026 | Revisión contra la rúbrica | Cambiar a la historia del mixtape para alguien, que elegí entre tres propuestas | Juntar objetos con contador 0/6, porque repetía la mecánica del ejemplo |
| 01/12/2026 | Modelos y materiales | Optimizar las texturas del cassette y del walkman; cassettes opacos | Reexportar el cassette desde C4D: perdía sus etiquetas. Solo la carpa pasó por C4D |
| 01/12/2026 | Canciones y datos curiosos | Mis seis canciones; datos verificados con fuente | Los primeros datos (muy aburridos) y la palabra "rolas"; cambié "La negra Tomasa" por "Mátenme porque me muero" y Aterciopelados por Fobia |
| 02/12/2026 | El final | Dedicatoria, firma con mi nombre y el cassette en 3D con su etiqueta | El final de solo texto, porque no se veía el regalo |
| 02/12/2026 | Audio | Recortar mis efectos y canciones a mp3 ligeros; el lápiz al escribir | Los .wav completos (el del tianguis pesaba 207 MB) |
| 02/12/2026 | Extra: instancias | El rack de cassettes con `InstancedMesh` | Post-proceso y versión móvil, por tiempo |
