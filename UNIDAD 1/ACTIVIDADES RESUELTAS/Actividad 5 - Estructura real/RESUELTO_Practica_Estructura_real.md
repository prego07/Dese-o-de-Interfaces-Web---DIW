# Estructura real: guía de práctica (para imprimir)

**Qué se pide:** replicar con HTML y CSS esa imagen.
**Entrega:** un único archivo `.html` (CSS dentro de `<style>`). **Validar en** validator.w3.org.

![alt text](PaginaReplicar.png)

---

## 1. El dibujo (esquema)

```
+----------------------------------------------------------+
|                        <header>                          |  75px
+----------------------------------------------------------+
      15px de hueco
+---------+  +----------------------------+  +-----------+
|         |  | <section>        (rótulo)  |  |           |
|         |  |  +----------------------+  |  |           |
|         |  |  |      <header>        |  |  |           |  75px
|         |  |  +----------------------+  |  |           |
|  <nav>  |  |  +----------------------+  |  | <aside>   |
|         |  |  |                      |  |  |           |
|  150px  |  |  |      <article>       |  |  |   150px   |  300px
|         |  |  |                      |  |  |           |
|         |  |  +----------------------+  |  |           |
|         |  |  +----------------------+  |  |           |
|         |  |  |      <footer>        |  |  |           |  120px
|         |  |  +----------------------+  |  |           |
+---------+  +----------------------------+  +-----------+
                  400px  (padding 15px)          total 600px alto
      15px de hueco
+----------------------------------------------------------+
|                        <footer>                          |  75px
+----------------------------------------------------------+
```

### Medidas y colores (sacados de la imagen)

| Pieza | Medida | Color |
|---|---|---|
| Página (ancho total) | 730px | fondo blanco |
| `header` y `footer` generales | alto 75px | rojo `#cd5c5c`, texto blanco |
| Hueco entre piezas | 15px | |
| `nav` y `aside` | 150px de ancho, 600px de alto | rojo `#cd5c5c` |
| `section` | 400px de ancho, 600px de alto, padding 15px | rojo `#cd5c5c` |
| Rótulo `<section>` | alto 30px | texto blanco |
| `header` interno | alto 75px (ancho 370px) | verde caqui `#bdb76b` |
| `article` | alto 300px | `#bdb76b` |
| `footer` interno | alto 120px | `#bdb76b` |
| Texto | 24px, negrita, blanco, centrado | |

**Comprobación de cuentas:**
- Ancho: 150 + 15 + 400 + 15 + 150 = **730** ✔
- Alto de `section`: 15 (padding) + 30 (rótulo) + 15 + 75 + 15 + 300 + 15 + 120 + 15 (padding) = **600** ✔
- Ancho interior de `section`: 400 − 15 − 15 = **370** ✔

---

## 2. Método paso a paso (qué hacer y en qué orden)

1. **Mira la imagen y dibuja el árbol de cajas** en un papel: qué contiene a qué.
   - `.pagina` (columna) → `header`, `.cuerpo`, `footer`
   - `.cuerpo` (fila) → `nav`, `section`, `aside`
   - `section` (columna) → rótulo, `header`, `article`, `footer`
2. **HTML primero** (solo etiquetas semánticas y clases, sin CSS).
3. **Base del CSS:** `body{margin:0}` y fuente.
4. **Pagina:** `display:flex; flex-direction:column; gap:15px; width:730px`.
5. **Cuerpo:** `display:flex; gap:15px; height:600px`.
6. **Anchos fijos** de `nav` y `aside` (150px). La `section` mide 400px.
7. **Section:** `display:flex; flex-direction:column; gap:15px; padding:15px; box-sizing:border-box`.
8. **Alturas de las cajas verdes** (75 / 300 / 120) y colores.
9. **Centrar texto en las cajas:** `display:flex; justify-content:center; align-items:center`.
10. **Abre F12 y compara medidas** (flex badge, Computed): cada caja debe medir lo que dice la tabla.
11. **Valida** en validator.w3.org.

> Truco de orden: primero la estructura grande (filas y columnas), después lo pequeño (colores, textos, centrado).

---

## 3. Errores típicos (revísalos antes de entregar)

- [ ] Escribir `<header>` en el texto sin `&lt;` y `&gt;` → el navegador cree que es una etiqueta y no se ve.
- [ ] Olvidar `box-sizing:border-box` en `section` (el padding la hace más alta de 600px).
- [ ] Espacio entre número y unidad (`15 px`) o letra en lugar de número (`2opx`).
- [ ] `gap` en un elemento que no es flex ni grid (no hace nada).
- [ ] Márgenes por defecto del navegador (`body` 8px, `h2`) sin quitar.
- [ ] Usar `class` duplicada o `id` repetido.
- [ ] Olvidar `flex-direction:column` en la columna central (las cajas verdes saldrían en fila).
- [ ] Altura de la fila `.cuerpo` sin fijar: las columnas se encogen al contenido.

---

## 4. Variantes que pueden pedirte en el examen

- Cambiar a **grid**: `.pagina{display:grid}`, `.cuerpo{display:grid; grid-template-columns:150px 400px 150px; gap:15px}`.
- Una columna lateral **más ancha** o con otro color.
- **Quitar** una pieza (por ejemplo, sin `aside`): la `section` pasa a `flex:1`.
- Añadir **un `nav` con enlaces** en lista, sin viñetas: `ul{list-style:none; padding:0; margin:0}`.
- Otra caja verde dentro de `section`: solo hay que añadir una línea más en el HTML y una altura.

---

## 5. Solución comentada (compárala con la tuya DESPUÉS de intentarlo)

```html
<!DOCTYPE html>                                         <!-- Documento HTML5 -->
<html lang="es">                                        <!-- Raíz del documento; idioma español -->

<!-- =====================================================================
     BLOQUE 1: CABECERA TÉCNICA (head) con el CSS de la página
     ===================================================================== -->
<head>
    <meta charset="UTF-8">                              <!-- Codificación de caracteres (tildes, ñ, símbolos) -->
    <title>Estructura real</title>                      <!-- Título de la pestaña -->

    <style>                                             /* Aquí empieza el CSS (método FLEXBOX) */

        /* ---------- 1.1 BASE ---------- */
        body {
            margin: 0;                                  /* Quita el margen de 8px por defecto */
            font-family: Arial, sans-serif;             /* Tipo de letra de toda la página */
        }

        h2 {                                            /* El rótulo "<section>" */
            margin: 0;                                  /* Sin margen por defecto (lo controla el gap) */
        }

        /* ---------- 1.2 PÁGINA: columna con cabecera, cuerpo y pie ---------- */
        .pagina {
            display: flex;                              /* Activa flexbox */
            flex-direction: column;                     /* Apila: cabecera, cuerpo y pie de ARRIBA a ABAJO */
            gap: 15px;                                  /* Hueco de 15px entre las tres partes */
            width: 730px;                               /* Ancho de toda la estructura */
            margin: 11px 12px;                          /* Separación respecto al borde de la ventana */
        }

        /* ---------- 1.3 CAJAS ROJAS (comunes): header, nav, section, aside, footer ---------- */
        .caja {
            display: flex;                              /* Flex para centrar el texto de dentro */
            justify-content: center;                    /* Centra el texto en HORIZONTAL */
            align-items: center;                        /* Centra el texto en VERTICAL */
            background-color: #cd5c5c;                  /* Rojo (indianred) */
            color: #ffffff;                             /* Texto blanco */
            font-size: 24px;                            /* Tamaño del texto */
            font-weight: bold;                          /* Negrita */
        }

        /* ---------- 1.4 CABECERA Y PIE GENERALES ---------- */
        .cabecera, .pie {
            height: 75px;                               /* Altura de las franjas superior e inferior */
        }

        /* ---------- 1.5 CUERPO: tres columnas en fila ---------- */
        .cuerpo {
            display: flex;                              /* Nav, section y aside EN FILA */
            gap: 15px;                                  /* Hueco de 15px entre columnas */
            height: 600px;                              /* Altura de las columnas */
        }

        nav, aside {                                    /* Las dos columnas laterales */
            width: 150px;                               /* Ancho fijo de 150px */
        }

        /* ---------- 1.6 SECTION: columna central con cajas verdes ---------- */
        .central {
            display: flex;                              /* Flex para apilar sus hijos */
            flex-direction: column;                     /* De ARRIBA a ABAJO */
            gap: 15px;                                  /* Hueco de 15px entre hijos */
            align-items: stretch;                       /* Los hijos ocupan todo el ancho interior */
            width: 400px;                               /* Ancho de la columna central */
            padding: 15px;                              /* Aire interior de 15px por los 4 lados */
            box-sizing: border-box;                     /* El padding cuenta dentro de los 600px de alto */
        }

        .central h2 {                                   /* Rótulo "<section>" */
            height: 30px;                               /* Altura del rótulo */
            line-height: 30px;                          /* Texto centrado en vertical dentro de esos 30px */
            text-align: center;                         /* Texto centrado en horizontal */
            font-size: 24px;                            /* Mismo tamaño que el resto */
        }

        /* ---------- 1.7 CAJAS VERDES (dentro de section) ---------- */
        .verde {
            display: flex;                              /* Flex para centrar el texto */
            justify-content: center;                    /* Centra en HORIZONTAL */
            align-items: center;                        /* Centra en VERTICAL */
            background-color: #bdb76b;                  /* Verde caqui (darkkhaki) */
            color: #ffffff;                             /* Texto blanco */
            font-size: 24px;                            /* Tamaño del texto */
            font-weight: bold;                          /* Negrita */
        }
        .cab-interna { height: 75px; }                  /* <header> interno: 75px de alto */
        .articulo    { height: 300px; }                 /* <article>: 300px de alto */
        .pie-interno { height: 120px; }                 /* <footer> interno: 120px de alto */

    </style>                                            <!-- Aquí termina el CSS -->
</head>

<!-- =====================================================================
     BLOQUE 2: CUERPO (body): etiquetas semánticas HTML5
     ===================================================================== -->
<body>
    <div class="pagina">                                <!-- Contenedor general de la estructura -->

        <header class="caja cabecera">&lt;header&gt;</header>  <!-- Cabecera general (&lt; &gt; = < >) -->

        <div class="cuerpo">                            <!-- Fila con las tres columnas -->
            <nav class="caja">&lt;nav&gt;</nav>         <!-- Menú de navegación (columna izquierda) -->

            <section class="caja central">              <!-- Sección central -->
                <h2>&lt;section&gt;</h2>                <!-- Rótulo de la sección -->
                <header class="verde cab-interna">&lt;header&gt;</header>   <!-- Cabecera interna -->
                <article class="verde articulo">&lt;article&gt;</article>   <!-- Artículo principal -->
                <footer class="verde pie-interno">&lt;footer&gt;</footer>   <!-- Pie interno -->
            </section>

            <aside class="caja">&lt;aside&gt;</aside>   <!-- Contenido lateral (columna derecha) -->
        </div>

        <footer class="caja pie">&lt;footer&gt;</footer>        <!-- Pie general -->
    </div>
</body>
</html>
```


