# Bloques CSS 05: extras muy útiles

Los pequeños bloques que se escriben una vez y arreglan problemas en toda la página: imágenes, títulos, centrar, abreviaturas de `margin` y `padding`, unidades y colores. Incluye el mini-recordatorio para no confundirte en el examen.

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

    <div class="contenedor">                             <!-- Documento 02 -->

        <section class="presentacion centrado">          <!-- ★ EXTRA: .centrado (apartado 4) -->
            <h1>Relojes de autor</h1>                    <!-- ★ EXTRA: títulos (apartado 3) -->
        </section>

        <article class="noticia">
            <h2>Nueva colección</h2>                     <!-- ★ EXTRA: títulos -->
            <img src="img/reloj1.jpg" alt="Reloj clásico">  <!-- ★ EXTRA: imagen (apartado 2) -->
            <p>Texto de la noticia.</p>
        </article>

    </div>

    <footer class="pie">                                 <!-- Documento 03 -->
        <p>© 2026 KRONO</p>
    </footer>

</body>
</html>
```

> Los extras **no tienen clase propia** (salvo `.centrado`): los selectores `img` y `h1, h2, h3` apuntan a **todas** las etiquetas de ese tipo de la página.

---

## 2. Imágenes que nunca se salen de su caja

```css
img {
    max-width: 100%;             /* La imagen nunca es más ancha que su caja (no se sale) */
    height: auto;                /* La altura se ajusta sola para no deformar la imagen */
    display: block;              /* Quita el huequito raro que deja debajo una imagen "en línea" */
}
```

| Línea | Si la quito |
|---|---|
| `max-width: 100%` | Una foto grande se **sale de la caja** y obliga a hacer scroll horizontal |
| `height: auto` | La foto se **deforma** (estirada o aplastada) |
| `display: block` | Aparece un hueco blanco pequeño **debajo** de la imagen |

**Ojo:** es `max-width` y no `width`. Con `width: 100%` una imagen pequeña se estiraría hasta llenar la caja y se vería pixelada. Con `max-width: 100%` solo se **reduce** si no cabe.

Este bloque va **antes** de `.tarjeta img` (documento 03), para que la regla concreta pise a la general.

---

## 3. Títulos con mejor espaciado

```css
h1, h2, h3 {                     /* Varios selectores separados por COMA: mismas reglas para todos */
    margin-top: 0;               /* Quita el margen de arriba para que no empuje la caja */
    line-height: 1.2;            /* Títulos con líneas más juntas (el body tiene 1.5, que en un título se ve demasiado suelto) */
}
```

**La coma significa "y":** `h1, h2, h3 { }` es lo mismo que escribir tres reglas iguales.

| Escribo | Significa |
|---|---|
| `h1, h2 { }` | Los `h1` **y** los `h2` |
| `.menu a { }` (con espacio) | Los `a` que están **dentro** de `.menu` |
| `.tarjeta.destacada { }` (sin espacio) | Elementos con **las dos** clases |
| `.menu > a { }` | Los `a` que son hijos **directos** de `.menu` |

**Por qué `margin-top: 0`:** los títulos traen un margen por arriba que, dentro de una tarjeta, deja un hueco extra sobre el título.

---

## 4. Centrar una caja o su contenido (`.centrado`)

```css
.centrado {
    display: flex;               /* Caja flexible */
    justify-content: center;     /* Centra el contenido en HORIZONTAL */
    align-items: center;         /* Centra el contenido en VERTICAL */
}
```

**HTML:**
```html
<section class="presentacion centrado">
    <h1>Relojes de autor</h1>
</section>
```
```css
.presentacion {
    height: 300px;               /* Sin altura, no hay espacio sobrante en vertical para centrar */
    background-color: #0A1A2F;
    color: #FFFFFF;
}
```

> Aquí sí van **dos clases** en el mismo elemento, con un propósito claro: `.presentacion` es el aspecto y `.centrado` es la utilidad de centrar. Cada clase hace una sola cosa.

### Las cuatro formas de centrar, según qué quiero centrar

| Quiero centrar... | Uso |
|---|---|
| Un texto dentro de su caja (horizontal) | `text-align: center;` |
| Una caja con ancho fijo dentro de otra (horizontal) | `margin: 0 auto;` (como en `.contenedor`) |
| El contenido en horizontal **y** vertical | `display: flex; justify-content: center; align-items: center;` |
| El contenido en columna, centrado | `display: flex; flex-direction: column; align-items: center;` |

---

## 5. Mini-recordatorio (para no confundirte en el examen)

| Propiedad | Qué hace | Truco |
|---|---|---|
| `justify-content` | Manda en el eje **principal** (en fila = horizontal) | Justify = el eje de la fila |
| `align-items` | Manda en el eje **cruzado** (en fila = vertical) | Align = el otro eje |
| `gap` | Separación **entre** hijos | Se pone en el padre (el bloque) |
| `padding` | Aire **dentro** de la caja | Entre el borde y el contenido |
| `margin` | Aire **fuera** de la caja | Aleja la caja de las demás |
| `flex: 1` | "Ocupa lo que sobre" | Solo una columna lo lleva si hay laterales fijos |

```
┌─ margin ──────────────────────┐   ← aire FUERA
│ ┌─ border ────────────────┐   │
│ │ ┌─ padding ──────────┐  │   │   ← aire DENTRO
│ │ │      contenido      │  │   │
│ │ └─────────────────────┘  │   │
│ └──────────────────────────┘   │
└────────────────────────────────┘
        gap = hueco ENTRE hermanos (lo pone el padre)
```

**Si con flex cambias `flex-direction: column`, los ejes se intercambian:** `justify-content` pasa a ser vertical y `align-items` horizontal.

---

## 6. Abreviaturas de `margin` y `padding`

Mismo orden para `margin` y `padding`: **como las agujas del reloj**, empezando por arriba.

| Escribo | Arriba | Derecha | Abajo | Izquierda |
|---|---|---|---|---|
| `padding: 20px;` | 20 | 20 | 20 | 20 |
| `padding: 20px 40px;` | 20 | **40** | 20 | **40** |
| `padding: 10px 20px 30px;` | 10 | 20 | 30 | 20 |
| `padding: 10px 20px 30px 40px;` | 10 | 20 | 30 | 40 |

- **Dos valores:** el primero es **arriba/abajo**, el segundo **izquierda/derecha**. Por eso el pie es `24px 40px` y no `24px 24px`.
- **`margin: 0 auto;`:** 0 arriba/abajo y **auto** a izquierda/derecha = centra la caja.
- **Un lado concreto:** `margin-bottom: 16px;`, `padding-left: 12px;`.

**`border` también tiene su abreviatura:** `border: 1px solid #DDDDDD;` = grosor, estilo y color. Un solo lado: `border-bottom: 2px solid #9FEDFC;`.

---

## 7. Unidades: cuál uso

| Unidad | Qué es | Cuándo |
|---|---|---|
| `px` | Píxeles (fija) | Tamaños de letra, padding, bordes, alturas |
| `%` | Porcentaje de **su caja padre** | Anchos (`width: 50%`), imágenes |
| `rem` | Múltiplo del tamaño base de letra (1rem = 16px normalmente) | Tamaños de letra que escalan |
| `fr` | Parte del espacio sobrante (solo en grid) | `grid-template-columns: 1fr 1fr 1fr` |
| `vh` | Porcentaje del **alto de la ventana** | `min-height: 100vh` (pantalla completa) |
| `vw` | Porcentaje del **ancho de la ventana** | Más raro |

**Regla:** el número y la unidad van **pegados**: `24px` ✔ · `24 px` ✘ (la línea se descarta). La única excepción es el `0`, que no necesita unidad (`margin: 0`).

---

## 8. Colores: tres formas de escribirlos

| Formato | Ejemplo | Cuándo |
|---|---|---|
| Hexadecimal | `#0A1A2F` | Lo normal: es lo que te da el color picker de F12 |
| Nombre | `white`, `black`, `red` | Solo para pruebas rápidas |
| `rgb()` / `rgba()` | `rgba(0, 0, 0, 0.1)` | Cuando necesitas **transparencia** (sombras) |

**El cuarto valor de `rgba` es la opacidad, entre 0 y 1:**

| Escribo | Resultado |
|---|---|
| `rgba(0, 0, 0, 1)` | Negro sólido |
| `rgba(0, 0, 0, 0.5)` | Negro al 50% |
| `rgba(0, 0, 0, 0.1)` | Negro al 10% (sombra suave) |
| `rgba(0, 0, 0, 15)` ✘ | **Mal**: la opacidad máxima es 1 |

**Hexadecimal corto:** `#FFF` = `#FFFFFF`, `#000` = `#000000`.

---

## 9. Variables de color (opcional, pero cómodas)

Guardas la paleta **una vez** y la usas en todo el CSS. Si cambia un color, lo cambias en un solo sitio.

```css
:root {                          /* :root = la página entera. Aquí se definen las variables */
    --color-principal: #0A1A2F;  /* Los nombres siempre empiezan por dos guiones */
    --color-acento: #9FEDFC;
    --color-texto: #060000;
}

.cabecera {
    background-color: var(--color-principal);  /* var(...) pone el valor guardado */
    color: #FFFFFF;
}

.boton {
    background-color: var(--color-acento);
}
```

**Si las usas en el examen:** que estén **declaradas antes** de usarlas y con los **dos guiones** delante. Si dudas, escribe el hexadecimal directamente: es igual de válido.

---

## 10. Resumen: qué extra para qué problema

| El problema | El extra |
|---|---|
| Una foto se sale de la tarjeta | Apartado 2 (`img`) |
| Queda un hueco blanco bajo la imagen | `display: block` del apartado 2 |
| Los títulos tienen mucho espacio por arriba | Apartado 3 |
| Quiero centrar un título en una caja | Apartado 4 (`.centrado`) |
| No recuerdo qué lado es cuál en `padding` | Apartado 6 |
| Una sombra sale negra y opaca | `rgba` con opacidad `0.1`, no `10` (apartado 8) |

---

## 11. Errores típicos

| Error | Síntoma | Solución |
|---|---|---|
| `width: 100%` en lugar de `max-width: 100%` en `img` | Imágenes pequeñas pixeladas | `max-width: 100%` |
| Faltó `height: auto` | Foto deformada | Añadirlo |
| `.centrado` sin altura en el padre | No se ve centrado en vertical | Dar `height` o `min-height` a la caja |
| `justify-content` y `align-items` al revés | Se centra en el eje equivocado | Fila: justify = horizontal, align = vertical |
| `rgba(0,0,0,15)` | Sombra opaca o ignorada | La opacidad es `0.15` |
| `24 px` con espacio | La línea se descarta | `24px` |
| `padding: 24px 24px` creyendo que son 4 lados | El pie no se alinea con la cabecera | `padding: 24px 40px` |
| `--color` sin los dos guiones | La variable no existe | `--color-principal` |
| El `img` general **después** de `.tarjeta img` | Pisa el tamaño de la tarjeta | Las reglas generales van **primero** |

