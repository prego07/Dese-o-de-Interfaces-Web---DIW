# Guía de HTML semántico (DIW)

## 1. ¿Qué es "semántico" y por qué importa?

**Semántico = la etiqueta dice QUÉ ES el contenido**, no solo cómo se ve.

Analogía: los carteles de un centro comercial. Un `<div>` es una puerta sin cartel: no sabes qué hay detrás. Un `<nav>` es una puerta con el cartel "Menú". Un `<footer>` es la puerta con el cartel "Salida y datos del centro".

**¿Por qué usarlas?**
1. **Accesibilidad:** los lectores de pantalla saltan directamente a "menú" o "contenido principal".
2. **SEO:** los buscadores entienden mejor la estructura de la página.
3. **Mantenimiento:** otro programador lee el código y entiende la página sin comentarios.
4. **Es lo que se evalúa:** en el examen, cambiar `div` por la etiqueta correcta suma puntos.

---

## 2. Esqueleto completo, con el enlace a la hoja de estilos

```html
<!DOCTYPE html>                          <!-- Dice al navegador: esto es HTML5 -->
<html lang="es">                         <!-- Raíz de la página; idioma español -->
<head>                                   <!-- Información invisible (no se pinta) -->
    <meta charset="UTF-8">               <!-- Para que se vean tildes y ñ -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0"> <!-- Adapta la página a móviles -->
    <title>Título de la pestaña</title>  <!-- Texto de la pestaña del navegador -->
    <link rel="stylesheet" href="estilos.css"> <!-- ENLACE A LA HOJA DE ESTILOS: sin esta línea el CSS no se aplica -->
</head>
<body>                                   <!-- Todo lo que se VE va aquí dentro -->
    ...
</body>
</html>
```


## 3. Mapa mental: dónde va cada etiqueta

```
┌──────────────────────────────────────────────┐
│ <header>   logo + <nav> (menú)               │
├──────────────────────────────────────────────┤
│ <div class="contenedor">  (solo agrupa)      │
│ ┌──────────────────────────┬───────────────┐ │
│ │ <main>                   │ <aside>       │ │
│ │   <h1>                   │  filtros,     │ │
│ │   <section>              │  carrito,     │ │
│ │     <h2>                 │  relacionados │ │
│ │     <article>...</article>│              │ │
│ │   </section>             │               │ │
│ └──────────────────────────┴───────────────┘ │
├──────────────────────────────────────────────┤
│ <footer>   copyright, contacto, legales      │
└──────────────────────────────────────────────┘
```

## 4. Tabla de etiquetas semánticas

| Etiqueta | Qué es | Dónde va | Ojo |
|---|---|---|---|
| `<header>` | Cabecera (logo, menú, título) | Arriba de la página, o de un `article` / `section` | Puede haber más de uno |
| `<nav>` | Bloque de navegación | Normalmente dentro del `header`; también en el pie | Para los **bloques de enlaces de navegación**, no para cualquier enlace suelto |
| `<main>` | Contenido principal | Entre cabecera y pie | **Solo uno** visible por página |
| `<section>` | Bloque temático | Dentro de `main` | Debe llevar un título (`h2`...) |
| `<article>` | Pieza **independiente** | Dentro de `section` o `main` | Se entendería sola (tarjeta, noticia, opinión) |
| `<aside>` | Contenido **secundario** | Al lado del `main` | Filtros, carrito, relacionados, publicidad |
| `<footer>` | Pie | Abajo de la página (o de un `article`) | Copyright, contacto, legales |
| `<figure>` + `<figcaption>` | Imagen con pie de foto | Dentro de `main` o `section` | `figcaption` va dentro de `figure` |

---

## 5. Tres páginas completas (formatos típicos)

### A. Tienda online: catálogo con filtros y tarjetas

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Catálogo · KRONO</title>
    <link rel="stylesheet" href="estilos.css">          <!-- Hoja de estilos -->
</head>
<body>

    <header class="cabecera">                            <!-- Cabecera de TODA la página -->
        <div class="logo">KRONO</div>                    <!-- div: solo da estilo al logo -->
        <nav class="menu">                               <!-- Menú principal -->
            <ul>
                <li><a href="inicio.html">Inicio</a></li>
                <li><a href="catalogo.html" aria-current="page">Catálogo</a></li> <!-- Página actual -->
                <li><a href="carrito.html">Carrito</a></li>
            </ul>
        </nav>
    </header>

    <div class="contenedor">                             <!-- div: agrupa las columnas para el flex/grid -->

        <aside class="filtros">                          <!-- Contenido secundario: filtros -->
            <h2>Filtros</h2>
            <ul>
                <li>Deportivos</li>
                <li>Clásicos</li>
            </ul>
        </aside>

        <main class="catalogo">                          <!-- Contenido principal -->
            <h1>Nuestros relojes</h1>                    <!-- UN solo h1 -->
            <section class="productos">                  <!-- Bloque temático con título -->
                <h2 class="oculto">Listado de productos</h2> <!-- Título de la sección -->
                <article class="producto">               <!-- Cada tarjeta es independiente -->
                    <h3>Pulse One</h3>
                    <p>Cinco días de batería.</p>
                    <a href="ficha.html" class="boton">Ver ficha</a>
                </article>
                <article class="producto">
                    <h3>Pulse Sport</h3>
                    <p>GPS y resistencia al agua.</p>
                    <a href="ficha.html" class="boton">Ver ficha</a>
                </article>
            </section>
        </main>

    </div>

    <footer class="pie">                                 <!-- Pie de TODA la página -->
        <p>© 2026 KRONO · Proyecto académico</p>
    </footer>

</body>
</html>
```

### B. Portada de un diario digital

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portada · Diario Deportivo</title>
    <link rel="stylesheet" href="css/estilos.css">      <!-- CSS en la subcarpeta css -->
</head>
<body>

    <header class="cabecera">
        <a href="index.html" class="logo">DIARIO</a>     <!-- El logo es un enlace al inicio -->
        <nav class="menu" aria-label="Secciones">        <!-- aria-label: nombre del menú para lectores -->
            <ul>
                <li><a href="futbol.html">Fútbol</a></li>
                <li><a href="motor.html">Motor</a></li>
                <li><a href="agenda.html">Agenda</a></li>
            </ul>
        </nav>
    </header>

    <main class="portada">                               <!-- Todo el contenido principal -->
        <h1 class="oculto">Portada</h1>                  <!-- h1 de la página (puede ocultarse con CSS) -->

        <article class="destacada">                      <!-- Noticia principal -->
            <figure>
                <img src="img/final.jpg" alt="Jugadores celebrando el título">
                <figcaption>El equipo celebra el título.</figcaption>
            </figure>
            <header>                                     <!-- header de la noticia, no de la página -->
                <h2>Gran final y título para el equipo local</h2>
                <p class="fecha">Publicado hoy</p>
            </header>
            <p>Resumen de la noticia...</p>
        </article>

        <section class="secundarias">                    <!-- Noticias secundarias -->
            <h2>Más noticias</h2>
            <article><h3>Titular 2</h3><p>Entradilla...</p></article>
            <article><h3>Titular 3</h3><p>Entradilla...</p></article>
            <article><h3>Titular 4</h3><p>Entradilla...</p></article>
        </section>

        <aside class="lateral">                          <!-- Resultados y publicidad -->
            <h2>Resultados</h2>
            <ul>
                <li>Equipo A 2 - 1 Equipo B</li>
                <li>Equipo C 0 - 0 Equipo D</li>
            </ul>
        </aside>
    </main>

    <footer class="pie">
        <nav aria-label="Enlaces legales">               <!-- Otro nav, ahora en el pie -->
            <ul>
                <li><a href="aviso-legal.html">Aviso legal</a></li>
                <li><a href="contacto.html">Contacto</a></li>
            </ul>
        </nav>
        <p>© 2026 Diario Deportivo</p>
    </footer>

</body>
</html>
```

### C. Web de una sola página (restaurante o negocio local)

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Restaurante Ejemplo · Santiago de Compostela</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>

    <header id="cabecera">
        <a href="#portada" id="logo">Ejemplo</a>
        <nav id="menu-principal">
            <ul>
                <li><a href="#portada">Inicio</a></li>          <!-- # + id de la sección: salta a ella -->
                <li><a href="#conocenos">Conócenos</a></li>
                <li><a href="#carta">Carta</a></li>
                <li><a href="#contacto">Contacto</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section id="portada">                          <!-- id: lo usa el enlace de arriba -->
            <h1>Restaurante Ejemplo</h1>
            <p>Cocina tradicional de producto fresco.</p>
            <a href="#carta" class="boton">Ver la carta</a>
        </section>

        <section id="conocenos">
            <h2>Conócenos</h2>
            <figure>
                <video controls poster="img/local.jpg" width="640" height="360">
                    <source src="video/local.mp4" type="video/mp4">
                    Tu navegador no soporta vídeo.
                </video>
                <figcaption>Así se cocina en casa.</figcaption>
            </figure>
            <p>Historia del local...</p>
        </section>

        <section id="carta">
            <h2>Carta</h2>
            <h3>Entrantes</h3>
            <ul>                                         <!-- Lista de tarjetas -->
                <li>
                    <article class="tarjeta-plato">
                        <img src="img/plato1.jpg" alt="Croquetas caseras en un plato blanco">
                        <h4>Croquetas caseras</h4>
                        <p>De jamón y pollo asado.</p>
                        <p class="precio">8,00 €</p>
                    </article>
                </li>
            </ul>
        </section>

        <section id="contacto">
            <h2>Contacto</h2>
            <form action="#" method="post">              <!-- Formulario -->
                <label for="nombre">Nombre</label>       <!-- for = id del campo -->
                <input type="text" id="nombre" name="nombre" required>

                <label for="email">Email</label>
                <input type="email" id="email" name="email" required>

                <label for="mensaje">Mensaje</label>
                <textarea id="mensaje" name="mensaje" rows="4"></textarea>

                <button type="submit" class="boton">Enviar</button>
            </form>
        </section>
    </main>

    <footer id="pie">
        <p>Calle Ejemplo, 1 · Santiago de Compostela</p>
        <p><a href="tel:+34600000000">600 000 000</a> · <a href="mailto:info@ejemplo.es">info@ejemplo.es</a></p>
        <p>© 2026 Restaurante Ejemplo</p>
    </footer>

</body>
</html>
```

---

## 6. Decidir con dudas

| Pregunta | Respuesta |
|---|---|
| ¿`div` o semántica? | Si la caja **tiene significado** (menú, pie, lateral) → semántica. Si **solo agrupa o da estilo** → `div` |
| ¿`section` o `article`? | `article`: **se entendería sola** (noticia, tarjeta, opinión). `section`: **bloque de un tema** dentro de la página |
| ¿`section` o `div`? | Si lleva un **título propio** y es un tema → `section`. Si solo es un envoltorio → `div` |
| ¿`aside` o `section`? | `aside`: contenido **secundario** (filtros, publicidad, carrito). `section`: parte del contenido principal |
| ¿Puedo tener varios `header`? | Sí: uno de la página y uno por cada `article` o `section` que lo necesite |
| ¿Dónde va el `nav`? | Normalmente dentro del `header`. También puede haber uno en el pie (enlaces legales) |
| ¿Varios `h1`? | No: **uno por página**. Los demás títulos bajan de nivel |
| ¿Logo: imagen o texto? | Si es un enlace al inicio, `<a href="index.html">` con la imagen o el texto dentro |

---

## 7. Jerarquía de títulos

```html
<!-- ✅ BIEN: baja de nivel sin saltarse ninguno -->
<h1>Nuestros relojes</h1>
    <h2>Deportivos</h2>
        <h3>Pulse Sport</h3>
    <h2>Clásicos</h2>
        <h3>Pulse One</h3>

<!-- ❌ MAL: dos h1 y salto de h1 a h4 -->
<h1>Nuestros relojes</h1>
<h4>Pulse Sport</h4>
<h1>Clásicos</h1>
```

Elige el nivel por **el orden de importancia**, no por el **tamaño** (el tamaño se cambia con CSS).

---

## 8. Enlaces y botones

| Quiero... | Código |
|---|---|
| Ir a otra página mía | `<a href="catalogo.html">Catálogo</a>` |
| Saltar a una sección de la misma página | `<a href="#carta">Carta</a>` (la sección lleva `id="carta"`) |
| Abrir una web externa en otra pestaña | `<a href="https://ejemplo.com" target="_blank" rel="noopener noreferrer">Ejemplo</a>` |
| Escribir un correo | `<a href="mailto:info@ejemplo.es">Email</a>` |
| Llamar por teléfono | `<a href="tel:+34600000000">600 000 000</a>` |
| Enlace de relleno (maqueta) | `<a href="#">Texto</a>` |
| Marcar la página actual en el menú | `<a href="catalogo.html" aria-current="page">Catálogo</a>` |

**¿Enlace o botón?** Si **lleva a otra página o sección** → `<a>`. Si **ejecuta una acción** (enviar un formulario, abrir un menú) → `<button>`. Visualmente se les puede dar el mismo estilo con la clase `.boton`.

---

## 9. Bloque o en línea

| Etiqueta | Tipo |
|---|---|
| `h1`-`h6`, `p`, `ul`, `ol`, `li`, `div`, `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `form` | **Bloque** |
| `a`, `span`, `img`, `strong`, `em`, `label`, `input` | **En línea** |
| `button` | En línea-bloque |

- **Bloque:** ocupa **todo el ancho** y empieza en línea nueva (como un párrafo).
- **En línea:** ocupa **solo lo que mide** y se queda junto al texto (como una palabra).
- Se cambia con CSS: `display: block`, `inline` o `inline-block`.

---

## 10. Ejercicio de repaso: de `div` a semántica

**Enunciado:** convierte los `div` en las etiquetas semánticas correctas. Las clases se mantienen.

**ANTES:**
```html
<div class="cabecera">
    <div class="logo">KRONO</div>
    <div class="menu">
        <ul><li><a href="#">Inicio</a></li><li><a href="#">Relojes</a></li></ul>
    </div>
</div>
<div class="contenedor">
    <div class="principal">
        <div class="titulo">Pulse One</div>
        <div class="tarjeta">Cinco días de batería.</div>
    </div>
    <div class="lateral">Filtros</div>
</div>
<div class="pie">© 2026 KRONO</div>
```

**DESPUÉS:**
```html
<header class="cabecera">                                <!-- div de cabecera → header -->
    <div class="logo">KRONO</div>                        <!-- el logo solo da estilo: se queda como div -->
    <nav class="menu">                                   <!-- div del menú → nav -->
        <ul><li><a href="#">Inicio</a></li><li><a href="#">Relojes</a></li></ul>
    </nav>
</header>
<div class="contenedor">                                 <!-- solo agrupa columnas: se queda como div -->
    <main class="principal">                             <!-- contenido principal → main -->
        <h1 class="titulo">Pulse One</h1>                <!-- un título → h1, no un div -->
        <article class="tarjeta">Cinco días de batería.</article> <!-- pieza independiente → article -->
    </main>
    <aside class="lateral">Filtros</aside>               <!-- contenido secundario → aside -->
</div>
<footer class="pie">© 2026 KRONO</footer>                <!-- pie → footer -->
```

**Cuántos cambios hay:** header, nav, main, h1, article, aside y footer (7). Se mantienen como `div`: `.logo` y `.contenedor`.

---

## 11. Errores típicos (revisa antes de entregar)

1. Dos `<h1>` o dos `<main>` en la misma página.
2. Saltarse niveles de título (un `h1` seguido de un `h4`).
3. Usar `<nav>` para un enlace suelto que no es navegación principal.
4. `<img>` sin `alt`.
5. Todo hecho con `div` (la página funciona, pero no es semántica).
6. Poner `<header>` o `<footer>` de página dentro de `<main>`.
7. Olvidar `<meta charset="UTF-8">` (las tildes se ven rotas).
8. **Olvidar el `<link rel="stylesheet">`** o escribir mal la ruta (la página sale sin estilo).
9. Poner el `<link>` fuera del `<head>`.
10. `<section>` sin título dentro.
11. `<label>` sin `for` o con un `for` distinto del `id` del campo.
12. Usar `<div>` o `<span>` como botón en lugar de `<button>` o `<a>`.

---

## 12. Cómo se conecta con el CSS

La etiqueta dice **qué es**; la clase dice **cómo se llama** para darle estilo:

```html
<header class="cabecera">...</header>
```

```css
nav { ... }            /* se apunta a todas las etiquetas nav */
.cabecera { ... }      /* se apunta por la clase */
#nivel { ... }         /* se apunta por id (id="nivel") */
.box > div { ... }     /* se apunta a los div que son hijos directos de .box */
h1, h2, h3 { ... }     /* se apunta a todos los de la lista */
nav ul { ... }         /* o por etiquetas anidadas: los ul dentro de un nav */
.boton:hover { ... }   /* Estado: a ese elemento solo mientras el ratón está encima */
```

---

