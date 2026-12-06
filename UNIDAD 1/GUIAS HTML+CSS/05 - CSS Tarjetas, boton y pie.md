# Bloques CSS 03: tarjeta, botón y pie

Último documento de la serie: los tres bloques que completan la página. La **tarjeta** y el **botón** van dentro del contenedor y el **pie** cierra la página.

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
        <section class="rejilla">                        <!-- Rejilla del documento 02 -->

            <article class="tarjeta">                    <!-- ★ TARJETA: DESDE AQUÍ... -->
                <img src="img/reloj1.jpg" alt="Reloj clásico de acero">
                <h3>Clásico</h3>
                <p>Esfera blanca y correa de cuero.</p>
                <p class="precio">149 €</p>
                <a href="#" class="boton">Comprar</a>    <!-- ★ BOTÓN -->
            </article>                                   <!-- ★ ...HASTA AQUÍ -->

            <article class="tarjeta">
                <img src="img/reloj2.jpg" alt="Reloj deportivo negro">
                <h3>Deportivo</h3>
                <p>Resistente al agua hasta 50 m.</p>
                <p class="precio">179 €</p>
                <a href="#" class="boton">Comprar</a>
            </article>

            <article class="tarjeta">
                <img src="img/reloj3.jpg" alt="Reloj de edición limitada">
                <h3>Edición limitada</h3>
                <p>Solo 100 unidades.</p>
                <p class="precio">299 €</p>
                <a href="#" class="boton">Comprar</a>
            </article>

        </section>
    </div>

    <footer class="pie">                                 <!-- ★ PIE: DESDE AQUÍ... -->
        <p>© 2026 KRONO</p>
        <ul>
            <li><a href="#">Aviso legal</a></li>
            <li><a href="#">Privacidad</a></li>
            <li><a href="#">Contacto</a></li>
        </ul>
    </footer>                                            <!-- ★ ...HASTA AQUÍ -->

</body>
</html>
```

| Clase | Etiqueta | Papel |
|---|---|---|
| `.tarjeta` | `<article>` | Caja de un elemento independiente (producto, noticia, servicio) |
| `.precio` | `<p>` | Texto destacado dentro de la tarjeta |
| `.boton` | `<a>` o `<button>` | Llamada a la acción |
| `.pie` | `<footer>` | Pie de la página |

**`<a>` o `<button>`:** si el botón **lleva a otra página**, es un `<a class="boton">`. Si **hace una acción** (enviar un formulario, abrir algo), es un `<button class="boton">`. El CSS es el mismo para los dos.

---

## 2. Orden en `estilos.css`

1. Base, cabecera y menú (doc 01)
2. Contenedor y columnas / rejilla (doc 02)
3. **Tarjeta**
4. **Botón**
5. **Pie**

---

## 3. Bloque TARJETA

```css
.tarjeta {
    background-color: #FFFFFF;       /* Fondo blanco de la tarjeta */
    border: 1px solid #DDDDDD;       /* Borde fino gris claro */
    border-radius: 8px;              /* Esquinas redondeadas */
    padding: 20px;                   /* Aire entre el borde y el contenido */
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1); /* Sombra suave: 0 a los lados, 2px abajo, 6px de difuminado, negro al 10% */
}

.tarjeta img {
    width: 100%;                     /* La imagen ocupa todo el ancho de la tarjeta */
    height: 180px;                   /* Altura fija para que todas las tarjetas queden iguales */
    object-fit: cover;               /* La imagen llena el hueco recortando lo que sobre, sin deformarse */
    display: block;                  /* Quita el huequito que deja debajo una imagen */
    border-radius: 4px;              /* Esquinas de la imagen un poco redondeadas */
    margin-bottom: 16px;             /* Separa la imagen del título */
}

.tarjeta h3 {
    margin: 0 0 8px;                 /* 0 arriba, 0 a los lados, 8px abajo */
    font-size: 20px;                 /* Tamaño del título */
}

.tarjeta p {
    margin: 0 0 12px;                /* Separación entre párrafos */
}

.precio {
    font-size: 24px;                 /* El precio, más grande */
    font-weight: bold;               /* En negrita */
    color: #0A1A2F;                  /* Color de la marca */
}
```

```
┌──────────────────────┐
│ ┌──────────────────┐ │
│ │      imagen      │ │  ← img: 100% de ancho, 180px de alto
│ └──────────────────┘ │
│ Clásico              │  ← h3
│ Esfera blanca...     │  ← p
│ 149 €                │  ← .precio
│ [ Comprar ]          │  ← .boton
└──────────────────────┘
   ↑ padding 20px alrededor, borde, esquinas y sombra
```

| Línea | Si la quito |
|---|---|
| `padding: 20px` | El texto se pega al borde de la tarjeta |
| `object-fit: cover` | Las fotos se deforman (estiradas o aplastadas) |
| `height: 180px` | Cada foto tiene su altura y las tarjetas no quedan alineadas |
| `display: block` | Queda un hueco blanco pequeño debajo de la imagen |
| `box-shadow` | La tarjeta se ve plana (no es obligatorio) |

### ESTADOS y Variantes de la tarjeta

**Tarjeta con efecto al pasar el ratón** (hover):
```css
.tarjeta {
    transition: transform 0.2s, box-shadow 0.2s;  /* El cambio se hace suave en 0,2 segundos */
}

.tarjeta:hover {
    transform: translateY(-4px);                  /* Sube 4px */
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);   /* Sombra más grande: parece que se levanta */
}
```

**Tarjeta de columna (botón siempre abajo, aunque el texto sea de distinta longitud):**
```css
.tarjeta {
    display: flex;                   /* El contenido de la tarjeta, en columna... */
    flex-direction: column;          /* ...uno debajo de otro */
}

.tarjeta .boton {
    margin-top: auto;                /* Empuja el botón al fondo de la tarjeta */
    align-self: flex-start;          /* Sin esto, en una columna flex el botón se estira a todo el ancho */
}
```

**Tarjeta horizontal (imagen a la izquierda, texto a la derecha):**
```html
<article class="tarjeta tarjeta-horizontal">
    <img src="img/reloj1.jpg" alt="Reloj clásico">
    <div class="tarjeta-texto">
        <h3>Clásico</h3>
        <p>Esfera blanca y correa de cuero.</p>
    </div>
</article>
```
```css
.tarjeta-horizontal {
    display: flex;                   /* Imagen y texto, en fila */
    gap: 20px;                       /* Separación entre ellos */
    align-items: center;             /* Centrados en vertical */
}

.tarjeta-horizontal img {
    width: 160px;                    /* Ancho fijo de la imagen */
    flex-shrink: 0;                  /* Que no se encoja */
    margin-bottom: 0;                /* Anula el margen de abajo de la tarjeta normal */
}
```

**Tarjeta sin imagen (servicio con icono o número):**
```html
<article class="tarjeta">
    <h3>Envío en 24 horas</h3>
    <p>Recibe tu pedido al día siguiente.</p>
</article>
```
Con el CSS base ya vale: el `img` que no existe no molesta.

---

## 4. Bloque BOTÓN

```css
.boton {
    display: inline-block;           /* Se comporta como línea pero admite padding y ancho (si no, el padding vertical no empuja) */
    background-color: #0A1A2F;       /* Fondo azul marino */
    color: #FFFFFF;                  /* Texto blanco */
    padding: 12px 24px;              /* Aire: 12px arriba/abajo, 24px izquierda/derecha */
    border: none;                    /* Sin borde (los <button> traen uno por defecto) */
    border-radius: 6px;              /* Esquinas redondeadas */
    font-size: 16px;                 /* Tamaño de letra */
    font-weight: 600;                /* Negrita media */
    text-decoration: none;           /* Quita el subrayado (si es un <a>) */
    cursor: pointer;                 /* El cursor cambia a manita */
}

.boton:hover {
    background-color: #1F3A5F;       /* Fondo más claro al pasar el ratón */
}

.boton:focus-visible {
    outline: 3px solid #9FEDFC;      /* Contorno visible al llegar con el teclado (Tab) */
    outline-offset: 2px;             /* Separado 2px del botón */
}

.boton:active {
    transform: translateY(1px);      /* Se "hunde" 1px mientras se pulsa */
}
```

**Los cuatro estados de un botón:**

| Estado | Selector | Cuándo |
|---|---|---|
| Normal | `.boton` | Siempre |
| Ratón encima | `.boton:hover` | Cursor encima |
| Teclado | `.boton:focus-visible` | Se llega con Tab |
| Pulsado | `.boton:active` | Mientras se hace clic |

### Variantes del botón

```html
<a href="#" class="boton boton-secundario">Ver más</a>
<a href="#" class="boton boton-grande">Comprar ahora</a>
<a href="#" class="boton boton-completo">Añadir a la cesta</a>
<button class="boton" disabled>Agotado</button>
```
```css
.boton-secundario {                  /* Botón "vacío": solo borde */
    background-color: transparent;   /* Sin fondo */
    color: #0A1A2F;                  /* Texto de la marca */
    border: 2px solid #0A1A2F;       /* Borde de 2px */
}

.boton-secundario:hover {
    background-color: #0A1A2F;       /* Al pasar el ratón se rellena */
    color: #FFFFFF;                  /* y el texto pasa a blanco */
}

.boton-grande {
    padding: 16px 32px;              /* Más aire */
    font-size: 18px;                 /* Letra más grande */
}

.boton-completo {
    display: block;                  /* Ocupa su propia línea... */
    width: 100%;                     /* ...y todo el ancho de la tarjeta */
    text-align: center;              /* Texto centrado */
}

.boton:disabled {
    background-color: #CCCCCC;       /* Gris: no se puede pulsar */
    color: #666666;
    cursor: not-allowed;             /* Cursor de "prohibido" */
}
```

Con dos clases (`class="boton boton-secundario"`) el elemento recibe **el bloque base y además los cambios de la variante**. La variante va **después** en el CSS para poder pisar al base.

**Tamaño táctil:** un botón debe medir **al menos 44 × 44 px**. Con `padding: 12px 24px` y letra de 16px la altura queda en torno a 48px: bien.

---

## 5. Bloque PIE

```css
.pie {
    background-color: #0A1A2F;       /* Mismo fondo que la cabecera */
    color: #FFFFFF;                  /* Texto blanco */
    display: flex;                   /* Copyright y enlaces, en fila */
    justify-content: space-between;  /* Uno a cada extremo */
    align-items: center;             /* Centrados en vertical */
    padding: 24px 40px;              /* 24px arriba/abajo, 40px a los lados (los mismos que la cabecera) */
}

.pie p {
    margin: 0;                       /* Quita el margen del párrafo para que no descuadre el centrado */
}

.pie ul {
    display: flex;                   /* Enlaces en fila */
    gap: 20px;                       /* Separación entre enlaces */
    list-style: none;                /* Sin viñetas */
    padding: 0;                      /* Sin sangría */
    margin: 0;                       /* Sin margen */
}

.pie a {
    color: #FFFFFF;                  /* Enlaces blancos */
    text-decoration: none;           /* Sin subrayado */
}

.pie a:hover {
    color: #9FEDFC;                  /* Cian al pasar el ratón */
    text-decoration: underline;      /* Y subrayado */
}

.pie a:focus-visible {
    outline: 3px solid #9FEDFC;      /* Contorno al llegar con Tab */
    outline-offset: 2px;
}
```

```
┌──────────────────────────────────────────────────────────┐
│ © 2026 KRONO                Aviso legal  Privacidad  ... │  ← .pie (flex)
└──────────────────────────────────────────────────────────┘
```

**Truco:** el padding del pie es **`24px 40px`**, igual que el de la cabecera (`20px 40px`): el contenido del pie queda alineado con el del header. Es el fallo que más se repite: pon **40px a los lados**.

### Variantes del pie

**Pie centrado (todo apilado y centrado):**
```css
.pie {
    flex-direction: column;          /* Uno debajo de otro */
    gap: 12px;                       /* Separación */
    text-align: center;              /* Texto centrado */
}
```

**Pie con tres columnas (marca, enlaces, contacto):**
```html
<footer class="pie pie-columnas">
    <div><h4>KRONO</h4><p>Relojes de autor.</p></div>
    <div><h4>Tienda</h4><ul><li><a href="#">Relojes</a></li><li><a href="#">Envíos</a></li></ul></div>
    <div><h4>Contacto</h4><p>info@krono.es</p></div>
</footer>
```
```css
.pie-columnas {
    display: grid;                          /* Rejilla... */
    grid-template-columns: repeat(3, 1fr);  /* ...de 3 columnas iguales */
    gap: 32px;                              /* Separación */
    align-items: start;                     /* Alineadas arriba, no centradas */
}

.pie-columnas ul {
    flex-direction: column;                 /* Los enlaces, uno debajo de otro */
    gap: 8px;
}
```

**Pie pegado abajo aunque haya poco contenido:**
```css
body {
    min-height: 100vh;               /* El body mide al menos el alto de la ventana */
    display: flex;                   /* Cabecera, contenedor y pie, en columna */
    flex-direction: column;
}

.contenedor {
    flex: 1;                         /* El contenedor ocupa lo que sobra y empuja el pie al fondo */
}
```
> Con esta variante el `.contenedor` tiene `margin: 0 auto`, pero dentro de un `body` flex en columna hay que añadirle `width: 100%` para que mantenga su `max-width` centrado.

---

## 6. Versión para móvil

```css
@media (max-width: 768px) {          /* Solo en pantallas de 768px o menos */
    .pie {
        flex-direction: column;      /* Copyright arriba, enlaces debajo */
        gap: 12px;
        padding: 20px;               /* Menos aire lateral */
        text-align: center;
    }

    .pie-columnas {
        grid-template-columns: 1fr;  /* Pie de tres columnas, a una sola */
    }

    .tarjeta-horizontal {
        flex-direction: column;      /* Imagen arriba y texto debajo */
    }

    .tarjeta-horizontal img {
        width: 100%;                 /* Imagen a todo el ancho */
    }
}
```

