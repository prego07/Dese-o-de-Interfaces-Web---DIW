# Bloques CSS 01: base, cabecera, logo y menú de enlaces

Este documento cubre **todo lo que necesita el `<header>`**: el bloque base que va siempre al principio, la cabecera con el logo, y el menú de enlaces.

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

    <header class="cabecera">                            <!-- ★ ESTE DOCUMENTO CUBRE DESDE AQUÍ... -->
        <div class="logo">KRONO</div>                    <!-- div: solo da estilo al logotipo -->
        <nav class="menu">                               <!-- nav: bloque de navegación principal -->
            <ul>                                         <!-- ul: lista sin orden -->
                <li><a href="#" aria-current="page">Inicio</a></li>  <!-- aria-current: la página donde estás -->
                <li><a href="#">Relojes</a></li>
                <li><a href="#">Opiniones</a></li>
                <li><a href="#">Contacto</a></li>
            </ul>
        </nav>
    </header>                                            <!-- ★ ...HASTA AQUÍ -->

    <div class="contenedor">                             <!-- div: agrupa las columnas (bloque de otro documento) -->
        <main class="principal"> ... contenido ... </main>
        <aside class="lateral"> ... contenido lateral ... </aside>
    </div>

    <footer class="pie">                                 <!-- Pie (bloque de otro documento) -->
        <p>© 2026 KRONO</p>
    </footer>

</body>
</html>
```

**Qué clase va con qué etiqueta:**

| Clase en el HTML | Etiqueta | Para qué se usa en el CSS |
|---|---|---|
| `.cabecera` | `<header>` | Fondo, flex y padding de la cabecera |
| `.logo` | `<div>` | Tamaño y letra del logotipo |
| `.menu` | `<nav>` | Etiqueta del bloque de navegación |

---

## 2. Orden en el que van los bloques en `estilos.css`

1. **Base** (siempre el primero)
2. **Cabecera y logo**
3. **Menú de enlaces**

El CSS se lee **de arriba a abajo**: las reglas de abajo pueden pisar a las de arriba.

---

## 3. Bloque BASE (va siempre al principio)

```css
* {
    box-sizing: border-box;      /* El padding y el borde se cuentan DENTRO del ancho (evita que las cajas se pasen de tamaño) */
}

body {
    font-family: Arial, sans-serif; /* Tipo de letra de toda la página (si no existe Arial, usa cualquiera sans-serif) */
    margin: 0;                      /* Quita el margen de 8px que el navegador pone por defecto */
    color: #060000;               /* Color del texto por defecto: casi negro */
    line-height: 1.5;               /* Altura de línea: 1.5 veces el tamaño de la letra (se lee mejor) */
}
```


## 4. Bloque CABECERA y LOGO: logo a la izquierda, menú a la derecha

```css
.cabecera {
    background-color: #0A1A2F;     /* Color de fondo de la cabecera (azul marino) */
    color: #FFFFFF;                /* Color del texto dentro de la cabecera (blanco) */
    display: flex;                   /* Convierte la cabecera en "caja flexible": sus hijos (logo y menú) se ponen EN FILA */
    justify-content: space-between;  /* Reparte el espacio sobrante: 1.º hijo pegado a la izquierda, último a la derecha */
    align-items: center;             /* Centra los hijos en VERTICAL (que logo y menú queden a la misma altura) */
    padding: 20px 40px;              /* Aire interior: 20px arriba/abajo, 40px izquierda/derecha */
}

.logo {
    font-size: 24px;                 /* Tamaño de letra del logo */
    font-weight: bold;               /* Letra en negrita */
    letter-spacing: 2px;             /* Separación entre letras (queda más "logotipo") */
}
```

### Cómo se ve

```
┌──────────────────────────────────────────────────────────┐
│ KRONO                       Inicio  Relojes  Opiniones   │   ← .cabecera (flex)
└──────────────────────────────────────────────────────────┘
  ↑ 1.º hijo (.logo)                 ↑ último hijo (nav)
  pegado a la izquierda               pegado a la derecha
```


## 5. Bloque MENÚ DE ENLACES (`nav ul`): en fila y sin viñetas

```css
nav ul {                         /* "Los ul que están DENTRO de un nav" (así no afecta a otras listas) */
    display: flex;               /* Los <li> se colocan en fila, uno al lado del otro */
    gap: 24px;                   /* Separación de 24px entre cada enlace */
    list-style: none;            /* Quita las viñetas (los puntitos) de la lista */
    padding: 0;                  /* Quita el sangrado a la izquierda que traen los ul por defecto */
    margin: 0;                   /* Quita el margen arriba/abajo que traen los ul por defecto */
}

nav a {                          /* "Los enlaces que están dentro del nav" */
    color: #FFFFFF;              /* Color del enlace (por defecto sería azul) */
    text-decoration: none;       /* Quita el subrayado del enlace */
    font-weight: 600;            /* Negrita media */
}

nav a:hover {                    /* Cuando el ratón está ENCIMA del enlace */
    color: #9FEDFC;              /* Cambia a cian */
    text-decoration: underline;  /* Aparece el subrayado como pista visual */
}

nav a:focus-visible {            /* Cuando se llega al enlace con el TECLADO (tabulador): accesibilidad */
    outline: 3px solid #9FEDFC;  /* Contorno de 3px, sólido, cian */
    outline-offset: 2px;         /* Separa el contorno 2px del enlace (que no lo pise) */
}

nav a[aria-current="page"] {     /* El enlace que tiene aria-current="page": la PÁGINA ACTUAL */
    color: #9FEDFC;              /* Se ve en cian... */
    border-bottom: 2px solid #9FEDFC; /* ...y con una línea debajo, para que se note dónde estás */
    padding-bottom: 4px;         /* Separa la línea del texto */
}
```

### Por qué `nav ul` y no solo `ul`
Un `ul` suelto afecta a **todas** las listas de la página (la lista de características del lateral también se pondría en fila). `nav ul` significa "**solo** los `ul` que están dentro de un `nav`".

### Los cuatro estados de un enlace

| Estado | Selector | Cuándo ocurre |
|---|---|---|
| Normal | `nav a` | Siempre |
| Ratón encima | `nav a:hover` | El cursor pasa por encima |
| Teclado | `nav a:focus-visible` | Se llega con el tabulador |
| Página actual | `nav a[aria-current="page"]` | El enlace es de la página donde estás para marcar en qué vista estamos. |



## 6. Variantes frecuentes de la cabecera

### 6.1 Cabecera fija (se queda arriba al bajar)

```css
.cabecera {
    position: sticky;            /* Se queda pegada arriba al hacer scroll */
    top: 0;                      /* Se pega al borde superior de la ventana */
    z-index: 10;                 /* Por encima del resto del contenido */
}
```

### 6.2 Logo como imagen

```html
<a href="index.html" class="logo"><img src="img/logo.png" alt="KRONO"></a>
```
```css
.logo img {
    height: 40px;                /* Altura del logo; el ancho se ajusta solo */
    display: block;              /* Quita el huequito de debajo de la imagen */
}
```

### 6.3 Logo centrado y menú debajo

```css
.cabecera {
    flex-direction: column;      /* Los hijos se apilan en COLUMNA (uno debajo del otro) */
    gap: 12px;                   /* Separación entre logo y menú */
}
```
Con `flex-direction: column`, los ejes se **intercambian**: `align-items: center` pasa a centrar en horizontal.

### 6.3 bis. Enlace destacado en el menú (tipo botón)

```html
<li><a href="#" class="destacado">Comprar</a></li>
```
```css
nav a.destacado {
    background-color: #9FEDFC;   /* Fondo cian */
    color: #060000;              /* Texto oscuro, que contraste con el cian */
    padding: 8px 16px;           /* Aire interior */
    border-radius: 999px;        /* Forma de píldora */
}
```

### 6.4 Versión para móvil

```css
@media (max-width: 768px) {      /* Todo lo de dentro solo vale en pantallas de 768 px o menos */
    .cabecera {
        flex-direction: column;  /* Logo arriba y menú debajo */
        gap: 12px;
        padding: 16px 20px;      /* Menos aire lateral */
    }
    nav ul {
        flex-wrap: wrap;         /* Si los enlaces no caben en una línea, pasan a la siguiente */
        justify-content: center; /* Centrados */
        gap: 12px 16px;          /* 12px entre filas, 16px entre columnas */
    }
}
```

---
