# Ampliación de la chuleta HTML: multimedia

Resumen del documento **"UD1 - HTML (Imágenes, Audio y Vídeo)"** de Luis.

## 1. Imágenes: `<img>`

```html
<img src="reloj.jpg" alt="Reloj inteligente deportivo" width="500" height="600">
<!-- src    = ruta del archivo (OBLIGATORIO)
     alt    = texto alternativo (OBLIGATORIO): accesibilidad, SEO y si la imagen falla
     width/height = tamaño en píxeles (evita que la página "salte" al cargar)
     No lleva etiqueta de cierre (elemento vacío) -->
```

Si solo pones `width`, el navegador calcula el `height` para no deformarla.

### Imagen con pie de foto: `<figure>` + `<figcaption>`

```html
<figure>                                       <!-- Contenedor semántico imagen + texto -->
    <img src="van-gogh.jpg" alt="La Noche Estrellada" width="500">
    <figcaption>Fig. 1: La Noche Estrellada, Van Gogh (1889).</figcaption> <!-- Pie visible -->
</figure>
```

### Carga diferida

```html
<img src="foto-pesada.jpg" alt="Viaje a Galicia" loading="lazy" width="600" height="400">
<!-- loading="lazy" → no descarga la imagen hasta que se acerca al scroll (más rápido)
     loading="eager" → carga inmediata (valor por defecto) -->
```

### Imágenes responsivas con `srcset` y `sizes`

```html
<!-- srcset = lista de archivos con su ancho real (480w = 480px de ancho), separados por comas
     sizes  = cuánto ocupará la imagen en pantalla: ≤600px → 100% del ancho; si no, 50% -->
<img src="reloj-mediano.jpg" alt="Reloj inteligente"
     srcset="img/reloj-pequeno.jpg 480w,
             img/reloj-mediano.jpg 1024w,
             img/reloj-grande.jpg 1920w"
     sizes="(max-width: 600px) 100vw, 50vw">
```

Misma foto, distinto tamaño: **el navegador elige** el archivo.

### `<picture>`: cambiar de imagen según la pantalla (dirección de arte)

```html
<picture>
    <source media="(min-width: 1024px)" srcset="img/paisaje-grande.jpg"> <!-- PC -->
    <source media="(min-width: 600px)" srcset="img/paisaje-crop.jpg">     <!-- Tablet -->
    <img src="img/paisaje-vertical.jpg" alt="Paisaje natural">            <!-- Móvil (y respaldo) -->
</picture>
```

El navegador lee los `source` **en orden** y usa el primero que se cumple. El `<img>` final es obligatorio.

### `<picture>` para formatos modernos

```html
<picture>
    <source srcset="foto-equipo.webp" type="image/webp"> <!-- Si soporta WebP, usa este -->
    <img src="foto-equipo.jpg" alt="Nuestro equipo">      <!-- Si no, este (respaldo) -->
</picture>
```

### ¿Qué formato elijo?

| Formato | Uso ideal | Característica |
|---|---|---|
| JPG | Fotografías | Buena compresión, sin transparencia |
| PNG | Logotipos, gráficos | Con transparencia, más pesado |
| SVG | Iconos, logos simples | Vectorial (no se pixela), editable con CSS |
| WebP | Todo uso web | Moderno, muy poco peso |
| GIF | Animaciones simples | Pocos colores |

---

## 2. Vídeo: `<video>`

```html
<video width="640" height="360" controls poster="img/miniatura.jpg"> <!-- controls = botones de reproducción; poster = imagen antes de cargar -->
    <source src="video1.webm" type="video/webm">  <!-- Primera opción de formato -->
    <source src="video1.mp4" type="video/mp4">    <!-- Si no soporta la primera, usa esta -->
    <track src="subtitulos.vtt" kind="subtitles" srclang="es" label="Español" default> <!-- Subtítulos -->
    Tu navegador no soporta vídeo.                <!-- Texto de respaldo para navegadores antiguos -->
</video>
```

| Atributo | Qué hace |
|---|---|
| `controls` | Muestra los botones (play, pausa, volumen) |
| `autoplay` | Empieza solo (**solo funciona si va con `muted`**) |
| `muted` | Sin sonido |
| `loop` | Se repite sin parar |
| `poster` | Imagen que se ve antes de reproducir |
| `width` / `height` | Tamaño (siempre ponlos) |

Vídeo de fondo silencioso y en bucle: `<video autoplay muted loop>`.

### Subtítulos `.vtt` (formato estricto)

```
WEBVTT - Subtítulos de ejemplo

1
00:00:01.000 --> 00:00:04.000
Hola a todos, bienvenidos.
```

- La **primera línea** debe ser `WEBVTT`.
- **Línea en blanco** entre el encabezado y cada bloque.
- Tiempo `HH:MM:SS.mmm` con **punto** (no coma) y la flecha `-->` con un espacio a cada lado.

### Vídeo de YouTube: `<iframe>`

```html
<iframe width="420" height="315"
        src="https://www.youtube.com/embed/ID_DEL_VIDEO?autoplay=1&mute=1">
</iframe>
<!-- ID_DEL_VIDEO = el código del vídeo en la URL de YouTube
     ?autoplay=1&mute=1 → empieza solo, pero silenciado
     ?controls=0 → oculta los controles -->
```

---

## 3. Audio: `<audio>`

Funciona igual que `<video>` (con `controls`, `autoplay`, `loop`, `muted` y varios `<source>`), pero sin imagen:

```html
<audio controls>                                  <!-- controls = reproductor con botones -->
    <source src="musica.mp3" type="audio/mpeg">   <!-- Formato mp3 -->
    <source src="musica.ogg" type="audio/ogg">    <!-- Alternativa -->
    Tu navegador no soporta audio.                <!-- Respaldo -->
</audio>
```

---

## Errores típicos

1. `<img>` sin `alt`.
2. Olvidar `controls` (el vídeo se ve, pero no hay botones).
3. `autoplay` sin `muted` (el navegador lo bloquea).
4. Poner la ruta mal (`img/foto.jpg` frente a `foto.jpg`): si no se ve, revisa la ruta.
5. En `<picture>`, olvidar el `<img>` final.
6. Subtítulos con coma en lugar de punto en los milisegundos.
