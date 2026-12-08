# Plantilla de análisis de una web (UD2) · 25 minutos


## 1. Visión general (3 min)

- **Qué es:** web de ____ (tipo de negocio) de ____ (una página / varias).
- **Público:** ____ (edad, intereses).
- **Objetivo:** ____ (presentar, vender, reservar, informar, contactar).
- **Estructura en una frase:** página de ____ columna(s) con ____ secciones: ____, ____, ____, ____.

## 2. Paleta de colores (4 min)

| Papel | Color (hex) | Dónde se usa |
|---|---|---|
| Principal | `#______` | botones, enlaces activos, logo |
| Secundario | `#______` | pie, bandas, iconos |
| Acento | `#______` | detalles, etiquetas, estrellas |
| Fondo | `#______` | fondo de página y tarjetas |
| Texto | `#______` | títulos y cuerpo |

- **Cómo se combinan:** "El ____ transmite ____ (naturaleza, confianza, energía...) sobre un fondo ____ que deja respirar el contenido."
- **¿Contraste suficiente?** Contraste suficiente: sí (texto oscuro sobre fondo claro).

**Cómo sacarlos:** en una web real, F12 → clic en el cuadradito de color de una regla de *Styles* → cuentagotas. En una imagen, cuentagotas de Figma (**I**).

## 3. Tipografía (3 min)

| Uso | Familia | Tamaño | Peso |
|---|---|---|---|
| Titular (h1) | ____ (serif / sans) | ____ px | ____ |
| Subtítulo (h2/h3) | ____ | ____ px | ____ |
| Texto | ____ | ____ px | ____ |
| Botones / menú | ____ | ____ px | ____ |

- **Combinación:** "Usa ____ para títulos y ____ para texto: contraste que ____ (jerarquiza / da personalidad)."
- **Interlineado:** ajustado / normal / holgado (`line-height` ≈ ____).
- Si **no puedes comprobar** la fuente, escribe "parece una ____ (serif o sans) tipo ____". No inventes un nombre.

**Cómo sacarla:** F12 → *Computed* → `font-family`, o la pestaña *Rendered Fonts*.

## 4. Composición y estructura (4 min)

Lista los bloques **de arriba abajo**, con su layout:

1. **Cabecera:** ____ (logo + menú + ____), fila con flex.
2. **Portada / hero:** ____ (imagen a ancho completo, título, texto de apoyo, ____ botón/es).
3. **Sección 2:** ____ (título + ____ tarjetas en rejilla de ____ columnas).
4. **Sección 3:** ____
5. **Sección 4:** ____
6. **Pie:** ____ columnas con ____.

- **Alineación:** contenido ____ (centrado / a la izquierda) con un contenedor de ~____ px.
- **Jerarquía visual:** lo primero que se ve es ____ por ____ (tamaño, color, posición).
- **Espaciado:** ____ (generoso / compacto), unos ____ px entre secciones.
- **Grid:** ____ columnas.
    Rejilla de 3 columnas en las tarjetas, 2 en reseña y mapa y 4 en el pie, con hueco constante entre ellas

## 5. Identidad corporativa y estilo visual (3 min)

- **Identidad:** logo ____ (icono + texto), color corporativo ____, tono ____ (cercano, formal, divertido). "Los colores, la tipografía y las fotos refuerzan ____."
- **Estilo visual:** ____ (limpio, minimalista, corporativo, cálido...). Rasgos: esquinas ____ (suaves / rectas), sombras ____, iconos ____ (de línea / rellenos), fotografía ____.

## 6. Componentes y patrones (3 min)

- **Navegación:** ____ (menú superior, hamburguesa, sticky...).
- **Acción:** botones primario (____) y secundario (____).
- **Contenido:** tarjetas con ____ (imagen, etiqueta, título, precio, botón).
- **Otros:** ____ (formulario, buscador, selector de idioma, mapa, reseñas).
- **Patrones:** hero ____, franjas ____, tarjetas ____, patrón de lectura **F** / **Z**.

## 7. Cómo la construiría (3 min) y valoración (2 min)

**HTML:** `header`, `nav`, `main`, `section`, `article`, `footer`.
**CSS:**
- `.contenedor` → `max-width: ____px; margin: 0 auto;` (solo centra).
- Cabecera: `display:flex; justify-content:space-between; align-items:center`.
- Hero: ____ (flex, imagen de fondo con `background-image`).
- Tarjetas: `display:grid; grid-template-columns: repeat(3, 1fr); gap: ____px`.
- Pie: `display:grid; grid-template-columns: repeat(4, 1fr)`.
- Móvil: `@media (max-width: 768px)` → una columna.

**Valoración:**
- **Fuertes:** ____ (claridad, coherencia, jerarquía...).
- **Mejorables:** ____ + cómo lo arreglarías.


<br>
<br>

## Ejemplo resuelto (nivel de detalle esperado)

**Visión general:** web de turismo activo en Galicia de una sola página, para público joven y adulto aficionado a la naturaleza. Objetivo: presentar experiencias y facilitar la reserva. Estructura: columna de bandas apiladas: cabecera, hero, experiencias, ventajas, reseña + mapa, pie.

**Paleta:** principal `#167F3D` (botones), secundario `#15532E` (pie), acento beige `#F7F0E0` y dorado (reseña), fondo `#F6F7F9`, texto azul marino. Verde sobre neutro: naturaleza y frescura, contenido que respira.

**Tipografía:** serif en títulos (~32 px, negrita; hero ~56 px) y sans-serif en texto (16 px, regular). Interlineado holgado.

**Composición:** cabecera (logo, menú, lupa, ES/GL, botón Reservar) · hero con foto a ancho completo y degradado blanco, texto a la izquierda con 2 botones · "Nuestras experiencias": 3 tarjetas · 3 ventajas con iconos sobre franja verde clara · reseña + mapa en 2 columnas · pie de 4 columnas. Contenedor de ~1100 px centrado.

**Identidad y estilo:** logo con icono de montaña y mar; color verde corporativo en logo, botones y menú activo. Estilo limpio y cercano: fotos grandes, esquinas suaves, sombras ligeras, iconos de línea.

**Componentes y patrones:** menú superior, botones primario y secundario, tarjetas con etiqueta, precio, valoración y botón; hero, franjas alternas, tarjetas.

**Construcción:** `.contenedor` centrado; cabecera con flex; hero con imagen de fondo y texto alineado a la izquierda; rejilla de 3 columnas para tarjetas y de 4 para el pie; `@media` a una columna en móvil.

**Valoración:** fuerte: ambiente coherente y camino claro hacia la reserva. Mejorable: muchas tarjetas alargarían la página en móvil; añadiría un formulario de contacto.
