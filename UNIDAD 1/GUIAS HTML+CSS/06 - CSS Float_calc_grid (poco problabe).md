# Bloques CSS 04: float, calc() y grid avanzado

Completa el documento 02 con lo que sale en la Actividad 4 (Posicionamiento): las mismas maquetas hechas con **float**, **flexbox** y **grid**, el uso de **calc()**, las cajas que ocupan varias celdas y, al final, una pequeña introducción a **position**.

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

    <div class="contenedor">                             <!-- Documento 02: centra y da aire -->
        <section class="cols-float">                     <!-- ★ BLOQUE: aquí cambia según la variante de este documento -->
            <div class="caja">Caja 1</div>               <!-- ★ HIJOS -->
            <div class="caja">Caja 2</div>
            <div class="caja">Caja 3</div>
        </section>
    </div>

    <footer class="pie">                                 <!-- Documento 03 -->
        <p>© 2026 KRONO</p>
    </footer>

</body>
</html>
```

**Misma estructura que en el documento 02:** `.contenedor` > bloque > hijos, una clase por elemento. En este documento solo cambia el bloque (nivel 2) y sus hijos.

---

## 2. ¿Cuál uso y cuándo?

| Técnica | Idea | Cuándo | Truco para recordarla |
|---|---|---|---|
| **`float`** | Las cajas "flotan" a un lado (técnica antigua) | Solo si el enunciado **pide float**, o para texto alrededor de una imagen | Globos que flotan: el padre se queda sin altura |
| **`flexbox`** | Una fila o una columna de cajas | Menús, cabeceras, 2-3 columnas | **Una dimensión** |
| **`grid`** | Filas **y** columnas a la vez | Maquetas con huecos, cajas que ocupan varias celdas | **Dos dimensiones** |

Orden en `estilos.css`: base, cabecera, contenedor (docs 01 y 02) y después el bloque que necesites de este documento.

---

## 3. FLOAT: tres columnas iguales

**HTML:**
```html
<div class="contenedor">
    <section class="cols-float">
        <div class="caja">Caja 1</div>
        <div class="caja">Caja 2</div>
        <div class="caja">Caja 3</div>
    </section>
</div>
```

**CSS:**
```css
.cols-float .caja {
    width: calc(100% / 3);       /* calc() hace cuentas: el ancho total dividido en 3 */
    height: 200px;               /* Altura fija de cada caja */
    float: left;                 /* Cada caja flota a la izquierda: se colocan una al lado de otra */
}

.cols-float::after {             /* Crea un elemento "invisible" al FINAL del bloque (el "clearfix") */
    content: '';                 /* Obligatorio: sin content, el ::after no existe (vacío = no muestra texto) */
    clear: both;                 /* Esta caja invisible se coloca DEBAJO de todos los flotantes */
    display: block;              /* Como bloque, para que el padre la rodee y recupere su altura */
}
```

> El `box-sizing: border-box` del bloque base (documento 01) ya hace que el borde y el padding no agranden las cajas. Sin él, `calc(100% / 3)` con borde se pasa de ancho y la tercera caja **baja a otra línea**.

**¿Por qué el `::after`?** Los elementos con `float` "salen" del flujo normal. El bloque cree que está vacío y **colapsa a altura 0** (el pie y el texto de debajo se suben encima). El `::after` con `clear: both` obliga al bloque a envolverlos de nuevo.

```
SIN clearfix                      CON clearfix
┌─ .cols-float (alto 0) ─┐        ┌─ .cols-float ─────────────┐
└────────────────────────┘        │ ┌─────┐ ┌─────┐ ┌─────┐   │
  ┌─────┐ ┌─────┐ ┌─────┐         │ │  1  │ │  2  │ │  3  │   │
  │  1  │ │  2  │ │  3  │         │ └─────┘ └─────┘ └─────┘   │
  └─────┘ └─────┘ └─────┘         └───────────────────────────┘
  (se salen del bloque)             (el bloque las envuelve)
```

**Regla:** si usas `float`, **siempre** va el clearfix en el padre.

---

## 4. FLOAT: dos columnas con hueco de 10px

**HTML:**
```html
<div class="contenedor">
    <section class="dos-float">
        <div class="izq">Columna izquierda</div>
        <div class="der">Columna derecha</div>
    </section>
</div>
```

**CSS:**
```css
.dos-float {
    border: 2px solid black;     /* Borde para ver el bloque */
    padding: 10px;               /* Aire interior */
}

.dos-float .izq {
    float: left;                 /* Columna izquierda flota a la izquierda */
    width: calc((100% - 10px) / 2); /* (Ancho total - hueco) / 2 */
    height: 200px;
}

.dos-float .der {
    float: right;                /* Columna derecha flota a la derecha */
    width: calc(50% - 5px);      /* La mitad menos 5px (la mitad del hueco) */
    height: 200px;
}

.dos-float::after {              /* El mismo clearfix de arriba (siempre que uses float) */
    content: '';
    clear: both;
    display: block;
}
```

**Por qué sale el hueco de 10px:** cada caja mide `(100% - 10px) / 2`, así que sobran justo 10px entre las dos. Con `float` **no existe `gap`**: el hueco hay que calcularlo.

---

## 5. calc(): las cuentas dentro de CSS

`calc()` deja **mezclar unidades** (porcentajes con píxeles).

| Quiero | Escribo |
|---|---|
| Un tercio del ancho | `width: calc(100% / 3);` |
| Todo el ancho menos 20px | `width: calc(100% - 20px);` |
| Mitad menos medio hueco de 10px | `width: calc(50% - 5px);` |
| Dos columnas con hueco | `width: calc((100% - 10px) / 2);` |

**Reglas:**
- **Espacios** alrededor de `+` y `-`: `calc(100% - 20px)` ✔ · `calc(100%-20px)` ✘ (se descarta).
- Para `*` y `/` los espacios son opcionales, pero ponlos.
- Se pueden usar paréntesis, como en matemáticas.

---

## 6. La misma maqueta (dos columnas) con FLEXBOX

**HTML:**
```html
<div class="contenedor">
    <section class="dos-flex">
        <div class="izq">Columna izquierda</div>
        <div class="der">Columna derecha</div>
    </section>
</div>
```

**CSS:**
```css
.dos-flex {
    border: 2px solid black;     /* Borde para ver el bloque */
    padding: 10px;               /* Aire interior */
    display: flex;               /* Las dos columnas, lado a lado */
    gap: 10px;                   /* Hueco de 10px entre ellas (sin calc ni trucos) */
}

.dos-flex .izq,
.dos-flex .der {
    flex: 1;                     /* Reparto igual del ancho */
    height: 200px;
}
```

**Comparación:** con flex no hay `calc`, ni clearfix, ni `float`. Es la forma más corta.

---

## 7. La misma maqueta con GRID (filas con altura fija)

Cada columna contiene dos cajas apiladas, con alturas distintas.

**HTML:**
```html
<div class="contenedor">
    <section class="dos-grid">
        <div class="izq">
            <div class="izq-arriba">Arriba</div>
            <div class="izq-abajo">Abajo</div>
        </div>
        <div class="der">
            <div class="der-arriba">Arriba</div>
            <div class="der-abajo">Abajo</div>
        </div>
    </section>
</div>
```

**CSS:**
```css
.dos-grid {
    border: 2px solid black;
    padding: 10px;
    display: grid;               /* Activa la rejilla */
    grid-template-columns: 1fr 1fr; /* Dos columnas iguales */
    gap: 10px;                   /* Hueco entre filas y columnas */
}

.dos-grid .izq {
    display: grid;               /* Rejilla DENTRO de la columna izquierda */
    grid-template-rows: 200px 200px; /* Dos filas: la primera de 200px y la segunda de 200px */
    gap: 10px;                   /* Hueco entre las dos cajas */
}

.dos-grid .der {
    display: grid;               /* Rejilla DENTRO de la columna derecha */
    grid-template-rows: 100px 300px; /* Dos filas de alturas distintas */
    gap: 10px;
}
```

**Una rejilla dentro de otra** es normal: el hijo de un grid puede ser, a su vez, otro grid.

---

## 8. GRID avanzado: cajas que ocupan varias celdas

Piensa en una **tabla** en la que algunas casillas se "fusionan".

**HTML:**
```html
<div class="contenedor">
    <section class="maqueta-grid">
        <div class="a">A</div>
        <div class="b">B</div>
        <div class="c">C</div>
    </section>
</div>
```

**CSS:**
```css
.maqueta-grid {
    display: grid;                          /* Activa Grid */
    grid-template-columns: 1fr 1fr 1fr;     /* Tres columnas iguales */
    grid-template-rows: 200px 200px;        /* Dos filas con estas alturas */
    gap: 10px;                              /* Separación entre filas y columnas */
}

.maqueta-grid .a {
    grid-column: 1 / 3;                     /* Ocupa desde la LÍNEA 1 hasta la LÍNEA 3 = columnas 1 y 2 */
    grid-row: 1;                            /* Se coloca en la primera fila */
}

.maqueta-grid .b {
    grid-column: 2;                         /* Segunda columna */
    grid-row: 2;                            /* Segunda fila */
}

.maqueta-grid .c {
    grid-column: 3;                         /* Tercera columna */
    grid-row: 1 / 3;                        /* Desde la línea 1 hasta la 3 = ocupa las DOS filas */
}
```

```
línea 1    línea 2    línea 3    línea 4
   ┌──────────┬──────────┬──────────┐ ← línea 1 (filas)
   │    A (columnas 1 y 2)│          │
   ├──────────┼──────────┤    C     │ ← C ocupa las dos filas
   │ (vacío)  │    B     │          │
   └──────────┴──────────┴──────────┘ ← línea 3 (filas)
```

**Las líneas, no las celdas.** Con 3 columnas hay **4 líneas** (la 1 es el borde izquierdo y la 4 el borde derecho). `grid-column: 1 / 3` significa "desde la línea 1 hasta la línea 3", es decir, las columnas 1 y 2.

| Quiero | Escribo |
|---|---|
| Ocupar 2 columnas desde donde esté | `grid-column: span 2;` |
| Ocupar toda la fila | `grid-column: 1 / -1;` |
| Ocupar 2 filas | `grid-row: span 2;` o `grid-row: 1 / 3;` |
| Colocar en una celda concreta | `grid-column: 2; grid-row: 2;` |

---

## 9. FLOAT para su uso real: texto alrededor de una imagen

Hoy el `float` casi solo se usa aquí.

**HTML:**
```html
<div class="contenedor">
    <article class="noticia">
        <img src="img/reloj1.jpg" alt="Reloj clásico">
        <p>Texto largo que rodea a la imagen. Texto largo que rodea a la imagen. Texto largo que rodea a la imagen.</p>
    </article>
</div>
```

**CSS:**
```css
.noticia img {
    float: left;                 /* La imagen se va a la izquierda y el texto la rodea */
    width: 200px;                /* Ancho de la imagen */
    margin: 0 20px 10px 0;       /* Arriba 0, derecha 20px, abajo 10px, izquierda 0 (separa la imagen del texto) */
}

.noticia::after {                /* Clearfix: el artículo envuelve a la imagen flotante */
    content: '';
    clear: both;
    display: block;
}
```

Para que la imagen vaya a la derecha: `float: right;` y el margen en el lado izquierdo (`margin: 0 0 10px 20px;`).

---

## 10. POSITION (opcional): colocar una caja encima de otra

Solo si lo pide el enunciado o aparece en tus actividades.

| Valor | Qué hace | Ejemplo típico |
|---|---|---|
| `static` | Valor por defecto: flujo normal | Todo |
| `relative` | Se queda en su sitio y sirve de **referencia** para sus hijos `absolute` | Una tarjeta con una etiqueta encima |
| `absolute` | Se coloca respecto al **padre con `position`** más cercano | Etiqueta "NUEVO" en una esquina |
| `sticky` | Se queda pegada al hacer scroll | Cabecera fija |
| `fixed` | Se queda pegada a la **ventana** | Botón de ayuda siempre visible |

**HTML:**
```html
<div class="contenedor">
    <article class="tarjeta-etiqueta">
        <span class="etiqueta">NUEVO</span>
        <h3>Edición limitada</h3>
    </article>
</div>
```

**CSS:**
```css
.tarjeta-etiqueta {
    position: relative;          /* Es la referencia de su hijo absolute */
    border: 1px solid #DDDDDD;
    padding: 40px 20px 20px;
}

.tarjeta-etiqueta .etiqueta {
    position: absolute;          /* Sale del flujo y se coloca respecto a la tarjeta */
    top: 10px;                   /* A 10px del borde de arriba de la tarjeta */
    right: 10px;                 /* A 10px del borde derecho de la tarjeta */
    background-color: #0A1A2F;
    color: #FFFFFF;
    padding: 4px 8px;
}
```

**Regla:** un `absolute` necesita un padre con `position: relative`. Si no, se coloca respecto a la página entera.

---

## 11. Resumen: qué bloque para qué petición

| Si el enunciado dice... | Usa |
|---|---|
| "Tres columnas con float" | Apartado 3 |
| "Dos columnas con float y un hueco de X px" | Apartado 4 y `calc()` del apartado 5 |
| "La misma maqueta con flexbox" | Apartado 6 |
| "La misma maqueta con grid y filas de altura fija" | Apartado 7 |
| "Una caja grande que ocupa dos columnas o dos filas" | Apartado 8 |
| "Texto alrededor de una imagen" | Apartado 9 |
| "Etiqueta encima de otro elemento" | Apartado 10 |

- **Columnas iguales:** `grid-template-columns: repeat(N, 1fr)` o `flex: 1` en cada hijo.
- **Hueco:** `gap`. Con `float` no existe: hay que usar `calc()` o márgenes.
- **Float = siempre clearfix** (`::after` con `content`, `clear` y `display`).

