# Carta 0X · Rock en español — *Lado A*

## 1. Mi carta en una frase

> **Mi carta es rock en español, y quien la abra va a armar su propio cassette en un puesto del Tianguis del Chopo, eligiendo una rola a la vez.**

---

## 2. Ficha de la carta

| | |
|---|---|
| **Género** | Rock en español (enfocado en el boom de finales de los 80 y los 90) |
| **Concepto** | *Lado A*: un sábado en el Tianguis Cultural del Chopo (CDMX). Llegas con un cassette virgen y un walkman prestado y grabas tu propio Lado A. |
| **Desafío** | Ninguno. Me enfoco en cumplir completos los requisitos mínimos. |

### Qué lo hace reconocible

- **El idioma como postura.** En los 60 y 70 mucho rock latinoamericano se cantaba en inglés o eran covers. El rock en español afirma que el rock también se canta aquí, en español.
- **Fusión con lo local.** Mezcla rock con ska, cumbia, son, tango o folclor (Café Tacvba, Maldita Vecindad, Aterciopelados).
- ***Rock en tu idioma* (1986–1990).** Campaña de BMG Ariola que juntó bandas de México, España y Argentina en compilados y llevó el género a la radio y a la televisión.
- **El Chopo.** El tianguis sabatino nació el 4 de octubre de 1980 en el Museo Universitario del Chopo (UNAM) como un mercado para intercambiar discos y revistas. Hoy es Patrimonio Cultural Inmaterial de la CDMX (2023).
- **Cultura material.** Cassettes grabados a mano con su J-card escrita con plumón, walkman, fanzines fotocopiados, lonas de colores y rótulos pintados.
- **Bandas de referencia** (solo se nombran en el texto; no se usan sus grabaciones ni sus logos): Caifanes, Soda Stereo, Café Tacvba, Maldita Vecindad, Los Prisioneros y Aterciopelados.

### Historia de la landing (2–3 líneas)

Sábado, 1988. Llegas al Chopo con un cassette virgen de 60 minutos y un walkman prestado. Recorres el puesto, escoges las seis rolas que le cambiaron el idioma al rock y te vas con tu Lado A grabado.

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
| **3. Landing** | Plano más cerrado de la mesa: los cassettes abajo y el tracklist a la izquierda. Al elegir uno, aparecen notas musicales. | Hace clic en un cassette y su rola se agrega al tracklist (ver Interacción). | Música en loop con el murmullo de fondo y un efecto de sonido para cada acción. |

---

## 5. Interacción

**Mouse**
- **Mover el mouse:** la cámara se inclina ligeramente hacia el cursor, como si te asomaras al puesto.
- **Pasar sobre un cassette:** el cassette se levanta de la mesa (raycasting) y suena un clic de plástico.
- **Clic en un cassette:** vuela al walkman, suena al entrar y se agrega su rola al tracklist del Lado A (contador 0/6).
- **Hacer scroll sobre la columna:** las notas aparecen una por una (ScrollTrigger).
- **Clic en ♪:** silencia o reactiva todo el audio.
- **Clic en ▭:** regresa a la postal.

**Teclado**
- **Enter:** entra a la carta.
- **Espacio:** play/pausa del walkman.
- **← / →:** rebobina o adelanta la cinta, con su sonido.
- **L:** abre o cierra la J-card con el tracklist.
- **M:** silencio.
- **Esc:** regresa a la postal.

---

## 6. Lista tentativa de assets

### Modelos (Cinema 4D → glTF `.glb`)
- `puesto.glb`: estructura del puesto con lona, postes y mesa
- `cassette.glb`: cassette low poly; se clona seis veces, una por rola
- `walkman.glb`: walkman con tapa
- Utilería opcional: caja de cassettes, bocina pequeña, fanzines planos y foco colgante

### Texturas
- `etiquetas.png`: atlas con las 6 J-cards dibujadas a mano, una por banda, con el nombre escrito (sin logos)
- `lona.jpg`: plástico de lona con arrugas
- `fotocopia.jpg`: textura de papel fotocopiado para los fanzines

### Música
- `musica-fondo.mp3`: grabaciones originales de las bandas.

### SFX (Freesound, CC0 / CC-BY)
- Play del walkman ("clac")
- Siseo de cinta (al entrar)
- Cassette entrando
- Cinta rebobinando
- Clic de plástico (hover)
- Murmullo de tianguis (loop)
