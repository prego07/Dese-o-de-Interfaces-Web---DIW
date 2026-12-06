# Bloques CSS 02: contenedor y columnas

Este documento cubre el **cuerpo de la página**: el contenedor y todas sus variantes (2 columnas, 3 columnas, columnas iguales, rejilla y rejilla con elementos grandes).

Va **después** del header y **antes** del pie.

---

## 1. HTML de referencia (con el enlace a la hoja de estilos)

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>KRONO</title>
    <link rel="stylesheet" href="estilos.css">           <!-- Enlace a la hoja de estilos (dentro del head) -->
</head>
<body>

    <header class="cabecera">                            <!-- Documento 01 -->
        <div class="logo">KRONO</div>
        <nav class="menu">
            <ul>
                <li><a href="#" aria-current="page">Inicio</a></li>
                <li><a href="#">Relojes</a></li>
                <li><a href="#">Contacto</a></li>
            </ul>
        </nav>
    </header>

    <div class="contenedor">                             <!-- ★ ESTE DOCUMENTO CUBRE DESDE AQUÍ... -->
        <div class="columnas-2">                         <!-- Bloque de disposición (aquí cambia según la variante) -->
            <main class="principal">
                <h1>Relojes de autor</h1>
                <p>Texto principal de la página.</p>
            </main>
            <aside class="lateral">
                <h2>Novedades</h2>
                <p>Texto lateral.</p>
            </aside>
        </div>
    </div>                                               <!-- ★ ...HASTA AQUÍ -->

    <footer class="pie">                                 <!-- Documento del pie -->
        <p>© 2026 KRONO</p>
    </footer>

</body>
</html>
```

## La estructura es SIEMPRE la misma: tres niveles

```
.contenedor            ← 1. Centra la página y da aire (siempre igual)
   └── BLOQUE          ← 2. Coloca a sus hijos (cambia según la variante)
          └── HIJOS    ← 3. Las columnas o tarjetas
```

```html
<div class="contenedor">
    <div class="columnas-2">      <!-- BLOQUE: columnas-2, columnas-3, columnas-iguales, rejilla o pagina-grid -->
        ...hijos...
    </div>
</div>
```

- **Cada elemento lleva UNA sola clase.** El `.contenedor` no se mezcla con la clase de columnas.
- **El CSS de la disposición** (`display: flex` o `display: grid`) va **en el BLOQUE** (nivel 2), y el ancho de cada columna en el hijo (nivel 3).
- **Selectores:** el bloque se escribe solo (`.columnas-2 { }`) y sus hijos con un espacio (`.columnas-2 .lateral { }`, que significa "el `.lateral` que está dentro de `.columnas-2`").

| Clase | Nivel | Etiqueta | Papel |
|---|---|---|---|
| `.contenedor` | 1 | `<div>` | Centra y da aire. Siempre igual |
| `.columnas-2` | 2 | `<div>` | Bloque de dos columnas (principal + lateral) |
| `.columnas-3` | 2 | `<div>` | Bloque de tres columnas (lateral + principal + lateral) |
| `.columnas-iguales` | 2 | `<section>` | Bloque de columnas de igual ancho |
| `.rejilla` | 2 | `<section>` | Bloque de rejilla (grid) |
| `.pagina-grid` | 2 | `<div>` | Bloque de dos o tres columnas con grid |
| `.principal` | 3 | `<main>` | Contenido principal (solo hay uno por página) |
| `.lateral` | 3 | `<aside>` | Columna lateral |
| `.columna` | 3 | `<article>` o `<div>` | Cada columna del bloque de columnas iguales |
| `.tarjeta` | 3 | `<article>` | Cada celda de la rejilla |

---

## 2. Orden en `estilos.css`

1. Base 
2. Cabecera y menú
3. **`.contenedor`** (el bloque común)
4. **Variante de columnas** que necesites 
5. Pie

---

## 3. Bloque BASE del contenedor (siempre el primero de este documento)

```css
.contenedor {
    max-width: 1100px;           /* El contenido nunca pasa de 1100px de ancho (en pantallas grandes no se estira sin fin) */
    margin: 0 auto;              /* 0 arriba/abajo; "auto" a izquierda y derecha = CENTRA el bloque en la página */
    padding: 40px 20px;          /* Aire interior: 40px arriba/abajo, 20px a los lados */
}
```

| Línea | Si la quito |
|---|---|
| `max-width: 1100px` | En un monitor grande el texto se estira de lado a lado y cuesta leerlo |
| `margin: 0 auto` | El contenedor queda pegado a la izquierda |
| `padding` | El texto se pega a los bordes de la ventana |

`.contenedor` **solo centra y da aire**. No coloca columnas: eso lo hace el bloque que pongas **dentro** (las variantes de abajo).

---

## 4. Variante A: DOS columnas (principal + lateral)

El caso más típico: contenido a la izquierda, lateral a la derecha.

**HTML:**
```html
<div class="contenedor">
    <div class="columnas-2">
        <main class="principal">...</main>
        <aside class="lateral">...</aside>
    </div>
</div>
```

**CSS:**
```css
.columnas-2 {
    display: flex;               /* Los hijos (main y aside) se ponen EN FILA */
    gap: 32px;                   /* Separación de 32px entre las dos columnas */
}

.columnas-2 .principal {
    flex: 1;                     /* Ocupa TODO el espacio que sobre */
}

.columnas-2 .lateral {
    width: 300px;                /* Ancho fijo de 300px */
    flex-shrink: 0;              /* Evita que se encoja cuando hay poco espacio */
}
```

```
┌──────────────────────────────┬────────────┐
│ .principal (flex: 1)         │ .lateral   │
│ ocupa lo que sobra           │ 300px fijos│
└──────────────────────────────┴────────────┘
              ←── gap 32px ──→
```

**Lateral a la izquierda:** solo cambia el **orden en el HTML** (pon el `<aside>` antes del `<main>`). El CSS es el mismo.

---

## 5. Variante B: TRES columnas (lateral + principal + lateral)

**HTML:**
```html
<div class="contenedor">
    <div class="columnas-3">
        <aside class="lateral">Menú de categorías</aside>
        <main class="principal">Contenido</main>
        <aside class="lateral">Publicidad / novedades</aside>
    </div>
</div>
```

**CSS:**
```css
.columnas-3 {
    display: flex;               /* Tres hijos en fila */
    gap: 24px;                   /* Separación entre columnas */
}

.columnas-3 .principal {
    flex: 1;                     /* La central ocupa el espacio sobrante */
}

.columnas-3 .lateral {
    width: 220px;                /* Las dos laterales, ancho fijo (el mismo selector sirve para las dos) */
    flex-shrink: 0;              /* Que no se encojan */
}
```

```
┌──────────┬────────────────────────┬──────────┐
│ .lateral │ .principal (flex: 1)   │ .lateral │
│  220px   │ lo que sobra           │  220px   │
└──────────┴────────────────────────┴──────────┘
```

**Regla:** las columnas con ancho fijo llevan `width` + `flex-shrink: 0`; **una sola** (la del contenido) lleva `flex: 1`.

---

## 6. Variante C: columnas IGUALES con flex (2, 3, 4... las que quieras)

Todas con el mismo ancho. **El CSS es el mismo** para 2, 3 o 4 columnas: solo cambia cuántos hijos pones en el HTML.

**HTML con tres columnas:**
```html
<div class="contenedor">
    <section class="columnas-iguales">
        <article class="columna"><h2>Clásicos</h2><p>Texto...</p></article>
        <article class="columna"><h2>Deportivos</h2><p>Texto...</p></article>
        <article class="columna"><h2>Edición limitada</h2><p>Texto...</p></article>
    </section>
</div>
```

**CSS:**
```css
.columnas-iguales {
    display: flex;               /* Los hijos en fila */
    gap: 24px;                   /* Separación entre columnas */
}

.columna {
    flex: 1;                     /* Cada hijo ocupa la MISMA parte del espacio (1 + 1 + 1) */
}
```

- **Dos columnas:** quita un `<article>` del HTML. El CSS no cambia.
- **Cuatro columnas:** añade un `<article>`. El CSS no cambia.
- Si quieres que una sea el **doble de ancha**: `.columna.ancha { flex: 2; }` (reparto 1 + 2 + 1).

**Limitación:** con flex, si hay muchos elementos (por ejemplo 6) **se quedan todos en una sola fila** y se aprietan. Para varias filas, usa la rejilla (siguiente variante).

---

## 7. Variante D: REJILLA con grid (varias filas de columnas iguales)

La rejilla coloca los elementos en **filas y columnas**. Con 6 tarjetas y 3 columnas salen **2 filas** sin tocar nada más.

**HTML con seis tarjetas:**
```html
<div class="contenedor">
    <section class="rejilla">
        <article class="tarjeta"><h3>Reloj 1</h3><p>Texto...</p></article>
        <article class="tarjeta"><h3>Reloj 2</h3><p>Texto...</p></article>
        <article class="tarjeta"><h3>Reloj 3</h3><p>Texto...</p></article>
        <article class="tarjeta"><h3>Reloj 4</h3><p>Texto...</p></article>
        <article class="tarjeta"><h3>Reloj 5</h3><p>Texto...</p></article>
        <article class="tarjeta"><h3>Reloj 6</h3><p>Texto...</p></article>
    </section>
</div>
```

**CSS (tres columnas):**
```css
.rejilla {
    display: grid;                          /* Activa la rejilla */
    grid-template-columns: repeat(3, 1fr);  /* 3 columnas, cada una 1fr (una parte igual del ancho) */
    gap: 24px;                              /* Separación entre filas Y entre columnas */
}

.tarjeta {
    padding: 20px;                          /* Aire dentro de la tarjeta */
    border: 1px solid #DDDDDD;              /* Borde fino gris */
    border-radius: 8px;                     /* Esquinas redondeadas */
}
```

```
┌────────┐ ┌────────┐ ┌────────┐
│ Reloj 1│ │ Reloj 2│ │ Reloj 3│   ← fila 1
└────────┘ └────────┘ └────────┘
┌────────┐ ┌────────┐ ┌────────┐
│ Reloj 4│ │ Reloj 5│ │ Reloj 6│   ← fila 2
└────────┘ └────────┘ └────────┘
```

### Cambiar el número de columnas: solo cambia el primer número

| Quiero | Escribo |
|---|---|
| 2 columnas | `grid-template-columns: repeat(2, 1fr);` |
| 3 columnas | `grid-template-columns: repeat(3, 1fr);` |
| 4 columnas | `grid-template-columns: repeat(4, 1fr);` |

### Rejilla que se adapta sola (sin `@media` que usamos en pantalla pequeña - móvil)

```css
.rejilla {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); /* Tantas columnas como quepan, cada una de 240px como mínimo */
    gap: 24px;
}
```
En pantalla ancha salen 4 o 5 columnas; en móvil, una.

### Flex o grid: cuál uso

| Situación | Uso |
|---|---|
| Una sola fila (menú, 2–3 columnas, lateral + principal) | **flex** |
| Varias filas de tarjetas | **grid** |
| Un lateral de ancho fijo y el resto flexible | **flex** (`flex: 1` + `width` fijo) |
| Rejilla de productos o galería | **grid** |

---

## 8. Variante E: rejilla con elementos que ocupan VARIAS columnas

Un elemento grande (destacado) que se extiende por más de una celda.

**HTML:**
```html
<div class="contenedor">
    <section class="rejilla">
        <article class="tarjeta destacada"><h3>Novedad del mes</h3></article>
        <article class="tarjeta"><h3>Reloj 2</h3></article>
        <article class="tarjeta"><h3>Reloj 3</h3></article>
        <article class="tarjeta"><h3>Reloj 4</h3></article>
        <article class="tarjeta"><h3>Reloj 5</h3></article>
    </section>
</div>
```

Aquí el elemento `.tarjeta.destacada` lleva **dos clases a propósito** (sin espacio en el CSS): es una tarjeta normal **y además** la destacada. Es el único sitio de este documento donde se combinan dos clases.

**CSS** (con `.rejilla` de 3 columnas del apartado 7):
```css
.tarjeta.destacada {
    grid-column: 1 / 3;          /* Empieza en la línea 1 y acaba en la 3 = ocupa DOS columnas */
}
```

Otras formas:

| Quiero | Escribo |
|---|---|
| Ocupar 2 columnas | `grid-column: span 2;` (o `1 / 3`) |
| Ocupar **todo el ancho** | `grid-column: 1 / -1;` (de la primera línea a la última) |
| Ocupar 2 filas de alto | `grid-row: span 2;` |

Las líneas se numeran **entre** las columnas, no en las columnas:

```
línea 1   línea 2   línea 3   línea 4
   │ col 1  │ col 2  │ col 3  │
   └────────┴────────┴────────┘
   grid-column: 1 / 3  → ocupa col 1 y col 2
```

---

## 9. Variante F: grid para la PÁGINA entera (principal + lateral)

Es lo mismo que la variante A pero con grid, por si te lo piden así.

```html
<div class="contenedor">
    <div class="pagina-grid">
        <main class="principal">...</main>
        <aside class="lateral">...</aside>
    </div>
</div>
```

```css
.pagina-grid {
    display: grid;
    grid-template-columns: 1fr 300px;      /* Columna 1: lo que sobra. Columna 2: 300px fijos */
    gap: 32px;
}
```

Tres columnas con grid: `grid-template-columns: 220px 1fr 220px;`

---

## 10. Versión para móvil (sirve para todas)

```css
@media (max-width: 768px) {                /* Solo en pantallas de 768px o menos */
    .columnas-2,
    .columnas-3,
    .columnas-iguales {
        flex-direction: column;            /* Las columnas pasan a apilarse una debajo de otra */
    }

    .columnas-2 .lateral,
    .columnas-3 .lateral {
        width: auto;                       /* El lateral ya no necesita 300px: ocupa todo el ancho */
    }

    .rejilla {
        grid-template-columns: 1fr;        /* La rejilla pasa a una sola columna */
    }
}
```

---

## 11. Resumen: qué bloque para qué petición

| Si el enunciado dice... | Usa |
|---|---|
| "Contenido y barra lateral" | Variante A (`columnas-2`) |
| "Menú lateral, contenido y publicidad" | Variante B (`columnas-3`) |
| "Tres columnas iguales de servicios / ventajas" | Variante C (`columnas-iguales`) |
| "Galería / catálogo / cuadrícula de productos" | Variante D (`rejilla`) |
| "Una tarjeta destacada más grande" | Variante E (`grid-column`) |
| "Hazlo con grid" | Variante F |

