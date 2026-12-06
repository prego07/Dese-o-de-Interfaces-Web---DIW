# Guía para analizar una interfaz (UD2): cómo hacerlo + ejemplos

**Extracción de elementos compositivos** de un sitio web o aplicación: paleta de colores, tipografías, composición, estructura, imagen corporativa, estilo visual...

| Formato | Estructura típica |
|---|---|
| **A. Tienda online** | Varias pantallas enlazadas (catálogo → ficha → carrito), con rejillas de productos y filtros |
| **B. Diario digital / portal de noticias** | Una portada multi-columna con muchos bloques de distinto tamaño |
| **C. Web de una sola página** (negocio local, restaurante, portfolio) | Secciones apiladas a las que se llega desde un menú de anclas, con portada, contenido y contacto |


## Los 11 pasos

| Nº | Paso | Pregunta que responde |
|---|---|---|
| 1 | Contexto | ¿Qué web es y para quién? |
| 2 | Estructura | ¿En qué bloques se divide? |
| 3 | Composición | ¿Cómo se ordena la mirada? |
| 4 | Color | ¿Cuál es la paleta y qué transmite? |
| 5 | Tipografía | ¿Qué fuentes usa y qué jerarquía? |
| 6 | Identidad corporativa | ¿Qué hace reconocible la marca? |
| 7 | Componentes | ¿Qué controles aparecen? |
| 8 | **Cómo lo construiría** | ¿Qué grid y qué medidas usaría? |
| 9 | Patrones de diseño | ¿Qué patrones reconozco? |
| 10 | Estilo visual | ¿Cómo describo su aspecto? |
| 11 | Valoración | Dos puntos fuertes y uno mejorable |


---

## Paso 1. Contexto

### Cómo hacerlo
- Di **qué web es** (tipo y nombre), **para quién** está pensada (público) y **qué objetivo** tiene (vender, informar, reservar...).
- Si hay varias pantallas, menciónalas en una frase.
- **Modelo:** *"Analizo la web de ___, un ___ dirigido a ___, cuyo objetivo es ___."*

### Ejemplos
**A. Tienda online**
> Analizo una tienda online de productos tecnológicos dirigida a usuarios jóvenes y adultos que quieren comparar y comprar desde el móvil o el ordenador. Su objetivo es llevar al usuario desde el catálogo hasta la compra con el menor número de pasos. Se compone de varias pantallas: inicio, catálogo, ficha de producto, carrito y pago.

**B. Diario digital**
> Analizo la portada de un diario digital de información deportiva, dirigido a aficionados que consultan noticias, resultados y agenda varias veces al día. Su objetivo es mostrar mucha información actualizada de un vistazo. Es una web con un volumen de contenido muy alto que cambia constantemente.

**C. Web de una sola página**
> Analizo la web de un restaurante de cocina tradicional, de una sola página, dirigida a clientes locales y turistas que buscan información rápida desde el móvil. Su objetivo es presentar el local y la carta y facilitar el contacto o la reserva.

---

## Paso 2. Estructura general

### Cómo hacerlo
Recorre la página **de arriba a abajo** y nombra los bloques: cabecera, menú, zona principal, laterales, secciones, pie.
- **Modelo:** *"La página se divide en cabecera con logotipo y menú, una zona principal con ___, una columna lateral con ___ y un pie con ___."*
- **Tip:** la estructura se corresponde con las etiquetas semánticas (`header`, `nav`, `main`, `aside`, `footer`).
- **Pregunta de control:** ¿la lectura es **lineal** (de arriba abajo) o en **varias columnas a la vez**?

### Ejemplos
**A. Tienda online** (estructura por pantallas, con rejillas)
> La web se organiza en varias pantallas enlazadas, y todas comparten la misma **cabecera** (logotipo, buscador, icono de carrito y menú de categorías) y el mismo **pie**. En el catálogo, la zona principal se divide en una **columna lateral de filtros** y una **rejilla de productos**. En la ficha, la estructura es de **dos mitades**: galería de imágenes a un lado e información y botón de compra al otro. El carrito se organiza en una lista de artículos y un **resumen del pedido** en un lateral.

**B. Diario digital** (estructura multi-columna)
> La portada tiene una **cabecera** con logotipo, accesos destacados y opciones de usuario, y debajo el **menú de secciones**. A continuación aparecen **varios bloques a la vez**: la noticia destacada ocupa la zona de mayor tamaño; las noticias secundarias se agrupan en bloques más pequeños; en un lateral se colocan resultados, agenda y espacios publicitarios. El **pie** es extenso, con enlaces a todas las secciones.

**C. Web de una sola página** (estructura lineal por secciones)
> La página es una **única columna de secciones apiladas**. Arriba, la **cabecera** con el logotipo y un menú cuyos enlaces llevan a las distintas secciones de la misma página. Después, una **portada** con el nombre y los botones de acción; una sección **"Conócenos"** con texto y vídeo o imagen; la **carta o servicios** en tarjetas; y una sección de **contacto** con formulario. Cierra el **pie** con dirección, horario y enlaces.

---

## Paso 3. Composición

### Cómo hacerlo
Responde a estas preguntas con los conceptos del temario:

| Pregunta | Concepto |
|---|---|
| ¿Qué es lo primero que veo? ¿Por qué (tamaño, color, espacio)? | **Jerarquía visual** |
| ¿Cómo agrupa lo que va junto? | **Proximidad** |
| ¿Los elementos siguen un eje común? | **Alineación** |
| ¿Se distingue bien el texto del fondo? | **Contraste** |
| ¿Es simétrica o asimétrica? ¿Está cargada o vacía? | **Equilibrio** y **espacio en blanco** |
| ¿Qué recorrido sigue el ojo? | **Lectura en F o en Z** |
| ¿Repite estilos, tamaños y posiciones? | **Consistencia** |

- **Modelo:** *"La jerarquía se apoya en ___ (tamaño, color, posición). La composición es ___ (simétrica/asimétrica), con ___ espacio en blanco, y sigue un recorrido en ___."*

### Ejemplos
**A. Tienda online**
> La jerarquía visual se apoya en la **imagen del producto y el precio**: son los elementos más grandes y con más contraste, y el botón de compra destaca por su color sobre el resto. Las tarjetas de producto aplican **proximidad** (imagen, nombre y precio juntos) y se **alinean** en una cuadrícula con espaciado uniforme, lo que da **consistencia**. El recorrido de lectura es de arriba a abajo y de izquierda a derecha.

**B. Diario digital**
> La jerarquía se establece por **tamaño y posición**: la noticia principal, con imagen y titular grandes, ocupa la parte superior y la mayor superficie; las secundarias se reducen progresivamente. La **proximidad** agrupa los contenidos de una misma sección, y los **separadores** y cambios de fondo delimitan zonas. El **contraste** del color de la navegación ayuda a localizarla. La contrapartida es la **densidad**: con tantos elementos, hay poco espacio en blanco.

**C. Web de una sola página**
> La composición es **centrada y de recorrido vertical**. La imagen o el titular de la portada son el foco, con un tamaño muy superior al resto. Cada sección mantiene **márgenes amplios** y mucho **espacio en blanco**, lo que da orden y calma. La **alternancia de fondos** entre secciones ayuda a separar contenidos, y la **consistencia** de tamaños y alineaciones refuerza la sensación de unidad.

---

## Paso 4. Color

### Cómo hacerlo
**Cómo extraerlo:** **F12 → Inspeccionar** sobre el elemento. En el panel de estilos, el cuadradito de color abre un selector con **cuentagotas** y el código hexadecimal.

**Ficha a rellenar:**

| Rol | Hex | Dónde se usa |
|---|---|---|
| Principal | `#______` | Logotipo, menú, fondos grandes |
| Secundario | `#______` | |
| Acento | `#______` | Botones y llamadas a la acción |
| Fondo | `#______` | |
| Texto | `#______` | |

**Después, clasifícala** con el temario:
- **Temperatura:** cálida (rojo, naranja, amarillo) o fría (azul, verde, violeta).
- **Armonía:** monocromática, análoga (colores vecinos), complementaria (opuestos) o tríada.
- **Psicología:** qué transmite (azul: tranquilidad y confianza; rojo: pasión y energía; verde: equilibrio...). *Son asociaciones culturales.*
- **Modelo:** *"Usa una paleta ___ de colores ___, con ___ como principal, que transmite ___. El ___ se reserva para las acciones."*

### Ejemplos
**A. Tienda online** (valores orientativos)

| Rol | Hex | Uso |
|---|---|---|
| Principal | `#1B3A5C` (azul) | Cabecera, títulos |
| Acento | `#F28C28` (naranja) | Botón de compra, ofertas |
| Fondo | `#FFFFFF` y `#F5F7FA` | Páginas y tarjetas |

> Combina **azul** (frío, confianza y seguridad, adecuado para una compra) y **naranja** (cálido, energía y urgencia). Son colores **complementarios**, así que el naranja destaca con fuerza y se reserva para el botón de compra: así se guía la atención hacia la acción principal.

**B. Diario digital** (valores orientativos)

| Rol | Hex | Uso |
|---|---|---|
| Principal | `#D0021B` (rojo) | Logotipo, barra de navegación |
| Fondo | `#FFFFFF` | Zonas de contenido |
| Neutros | `#F2F2F2` y gris oscuro | Bloques y textos |

> Paleta basada en un **rojo cálido** (energía, pasión) sobre fondo blanco y neutros. Es **limitada y reconocible**: el rojo señala lo principal (marca y navegación) y los neutros dejan respirar el contenido. Funciona casi como una paleta **monocromática con neutros**.

**C. Web de una sola página** (valores orientativos)

| Rol | Hex | Uso |
|---|---|---|
| Principal | `#0B3C5D` (azul marino) | Cabecera, pie, títulos |
| Fondo | `#F6F0E4` (crema) | Secciones claras |
| Acento | `#E8A317` (ámbar) | Botones de acción |
| Texto | `#1F2A33` | Párrafos |

> Paleta de **pocos colores**: un azul oscuro (confianza) y un crema cálido de base, y un ámbar reservado a las acciones. La oposición **frío/cálido** da equilibrio, y el uso exclusivo del ámbar en los botones hace que lo pulsable se encuentre enseguida. El texto oscuro sobre crema garantiza un **contraste** alto.

---

## Paso 5. Tipografía

### Cómo hacerlo
**Cómo extraerlo:** F12 → seleccionar el texto → panel **Calculado** (o Estilos): `font-family`, `font-size`, `font-weight`, `line-height`.

| Qué anoto | Ejemplo |
|---|---|
| **Familia y clasificación** | Roboto → sans-serif (otras: serif, script, display) |
| **Niveles de jerarquía** | Titular 32 px → subtítulo 20 px → texto 16 px |
| **Peso y estilo** | Negrita en titulares, regular en cuerpo |
| **Interlineado y espaciado** | Holgado / ajustado |
| **Combinación** | ¿Una familia o dos (títulos + texto)? |

- **Modelo:** *"Emplea una tipografía ___ (___) con una jerarquía basada en tamaño y peso: ___. Esto facilita ___."*

### Ejemplos
**A. Tienda online**
> Usa una única familia **sans-serif**, de trazo limpio, que transmite modernidad y claridad. La jerarquía se apoya en el **tamaño y el peso**: nombre del producto en tamaño medio, **precio en negrita y más grande** para destacarlo, y descripción en un tamaño pequeño. Mantener una sola familia da coherencia y ayuda a que el catálogo se pueda recorrer rápidamente.

**B. Diario digital**
> Combina una **serif** para los titulares (tono periodístico, tradición) con una **sans-serif** para etiquetas, resultados y textos auxiliares. La jerarquía es muy marcada: titular principal grande y en negrita, secundarios más pequeños y etiquetas mínimas. Esta organización permite **escanear** la página y detectar de inmediato qué información es más relevante.

**C. Web de una sola página**
> Usa **dos tipografías**: una **serif** para títulos, que aporta calidez y carácter, y una **sans-serif** para textos, etiquetas y botones, que se lee con claridad en pantalla. La jerarquía es escalonada (por ejemplo título 40 > subtítulo 24 > texto 16 > etiqueta 14), con un **interlineado** amplio y párrafos cortos que hacen cómoda la lectura en móvil.

---

## Paso 6. Identidad corporativa

### Cómo hacerlo
Según el temario, la identidad se construye con **logotipo, color, tipografía e imágenes**:
- **Logotipo:** ¿simple y reconocible? ¿Icono, texto o ambos?
- **Color y tipografía** de marca (ya sacados).
- **Imágenes:** ¿comparten estilo (fotografía real, ilustración, mismo tratamiento)?
- **Valores que transmite:** cercanía, tecnología, tradición...
- **Coherencia:** ¿se repite todo igual en cada pantalla?
- **Modelo:** *"La identidad se apoya en ___, ___ y ___, que transmiten ___ y se mantienen en todas las pantallas."*

### Ejemplos
**A. Tienda online**
> La identidad se apoya en un **logotipo** sencillo (nombre más un pequeño icono), una **paleta** de azul y naranja, una **tipografía** sans-serif y **fotografías de producto** con fondo neutro y una iluminación similar. Todo se repite en catálogo, ficha y carrito, lo que crea **familiaridad y confianza**, valores clave en una tienda en la que se paga.

**B. Diario digital**
> La identidad se reconoce por el **color corporativo** presente en el logotipo y la navegación, por un **logotipo** grande y simple y por elementos propios de su temática (por ejemplo, escudos o iconos de deporte). Transmite **dinamismo y autoridad informativa**. La coherencia entre secciones refuerza el reconocimiento de la marca.

**C. Web de una sola página**
> El **logotipo** combina el nombre del negocio con un elemento gráfico (por ejemplo, una ilustración) y tiene **versiones para fondo claro y oscuro**. Los colores, la tipografía y las fotografías (producto, local, equipo) refuerzan una imagen **cercana y artesanal**. La coherencia entre web, carta y rótulo consolida la imagen corporativa.

---

## Paso 7. Componentes

### Cómo hacerlo
El temario los agrupa en **cinco bloques funcionales**. Busca uno o dos ejemplos de cada uno **que veas realmente** en la página (no inventes los que no aparezcan):

| Bloque | Ejemplos a buscar |
|---|---|
| **Entrada y selección** | Campos de texto, desplegables, casillas, interruptores, selector de fecha |
| **Navegación e información** | Menús, buscador, migas de pan, paginación |
| **Acción** | Botones, enlaces de acción |
| **Notificación** | Avisos, alertas, mensajes de error o confirmación |
| **Organización del contenido** | Tarjetas, paneles, pestañas, separadores |

### Ejemplos
**A. Tienda online**
> **Navegación:** menú de categorías, buscador y migas de pan. **Acción:** botones "Añadir al carrito" y "Comprar". **Entrada y selección:** contador de cantidad, selector de talla o color y campos de pago. **Organización del contenido:** tarjetas de producto y panel de resumen del pedido. **Notificación:** mensaje de confirmación al añadir al carrito.

**B. Diario digital**
> **Navegación:** barra de secciones y enlaces como "Ver todo". **Acción:** botón de acceso a la cuenta. **Entrada y selección:** selector de país o de competición. **Organización del contenido:** tarjetas de noticias, contenedores de resultados y separadores entre zonas. **Notificación:** avisos de "Última hora".

**C. Web de una sola página**
> **Navegación:** menú de anclas que lleva a cada sección. **Acción:** botones como "Ver la carta" o "Cómo llegar". **Entrada y selección:** formulario de contacto con campos de texto y casilla de aceptación. **Organización del contenido:** tarjetas de platos o servicios. **Notificación:** mensajes de error o de envío correcto en el formulario.

---

## Paso 8. Cómo lo construiría (el paso clave)

### Cómo hacerlo
Fórmula: **estructura → columnas → proporciones → huecos → esqueleto CSS**.

1. **Cuenta las columnas visibles** de cada zona (¿2, 3, 4, 12?).
2. **Estima las proporciones** (¿el bloque principal ocupa el doble que el lateral? 2 : 1).
3. **Mira los huecos** entre bloques (aprox. 16, 24, 32 px).
4. **Elige la herramienta:** `flex` para filas simples (cabecera, menús), `grid` para rejillas y columnas.
5. **Escribe un esqueleto CSS** con lo que ya sabes.
6. **Comprueba con F12:** inspecciona el contenedor; si ves `display: grid` o `flex`, te dice cómo está construido de verdad (`grid-template-columns`, `gap`...).

- **Modelo:** *"Lo maquetaría con un grid de ___ columnas en proporción ___ y un hueco de ___ px; el bloque principal ocuparía ___; las secundarias se organizarían en ___."*

### Ejemplos
**A. Tienda online**
> En el catálogo usaría un `grid` de **dos columnas**: una lateral fija de unos 240 px para los filtros y otra flexible (`1fr`) para los productos. Dentro, una segunda rejilla de **cuatro columnas iguales** con un `gap` de 24 px. La cabecera sería un `flex` con `space-between`. En la ficha, un `grid` de dos columnas iguales (galería | información).

```css
.cabecera   { display: flex; justify-content: space-between; align-items: center; padding: 20px 40px; }
.catalogo   { display: grid; grid-template-columns: 240px 1fr; gap: 32px; }
.productos  { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.ficha      { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
```

**B. Diario digital** (estimación a partir de lo que se ve)
> Veo una zona principal ancha y una columna lateral más estrecha, así que usaría un `grid` de **dos columnas en proporción 2 : 1** con un `gap` de 24 px. La noticia destacada ocuparía las dos columnas (`grid-column: 1 / 3`) y las secundarias se colocarían debajo en una rejilla de **tres columnas iguales**. Los bloques laterales (resultados, publicidad) se apilarían en la columna estrecha.

```css
.portada     { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
.destacada   { grid-column: 1 / 3; }
.secundarias { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
```

**C. Web de una sola página**
> Cada sección ocuparía todo el ancho, con el contenido centrado en un contenedor de unos 1000 px (`max-width` y `margin: 0 auto`). La **portada** sería un bloque de altura de pantalla (`min-height: 100vh`) con el texto centrado con `flex`. Las tarjetas de la carta, una rejilla de **tres columnas iguales**, y el contacto, un `grid` de **dos columnas** (formulario | datos). Añadiría `@media` para pasar a una columna en pantallas pequeñas.

```css
.contenedor { max-width: 1000px; margin: 0 auto; padding: 0 24px; }
.portada    { min-height: 100vh; display: flex; align-items: center; justify-content: center; }
.carta      { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.contacto   { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
@media (max-width: 768px) { .carta, .contacto { grid-template-columns: 1fr; } }
```

---

## Paso 9. Patrones de diseño

### Cómo hacerlo
Según el temario, un patrón es **una solución estandarizada a un problema que se repite**. Elige los que reconozcas y **justifícalos con una frase** (qué problema resuelven):

| Patrón | Cuándo lo veo |
|---|---|
| **Magazine** (revista) | Varias columnas y bloques de distinto tamaño con jerarquía compleja |
| **Cajas / grid** | Cada contenido delimitado en un recuadro |
| **Tarjetas (cards)** | Cajas idénticas y modulares |
| **Columna única** | Se baja desplazando, sin distracciones |
| **Pantalla dividida** | Dos mitades con ideas distintas |
| **Asimétrico** | Aspecto dinámico y contemporáneo |
| **Imagen a pantalla completa (hero)** | Portada visual y envolvente |
| **Layout en F / en Z** | Recorrido de lectura |
| **Bloques / franjas** | Secciones apiladas que cambian al desplazar |

- **Modelo:** *"Se reconoce el patrón de ___, que resuelve ___ y permite ___."*

### Ejemplos
**A. Tienda online**
> Se reconoce el **diseño con tarjetas** en el catálogo, que permite comparar productos de un vistazo con un esquema modular y repetible, y un patrón de **pantalla dividida** en la ficha (imagen | información). El conjunto sigue el flujo clásico del comercio electrónico: catálogo → ficha → carrito → pago.

**B. Diario digital**
> El patrón principal es el **magazine layout**: cuadrícula multi-columna con una jerarquía compleja, ideal para mucho contenido. Se combina con **cajas/grid**, porque cada contenido está delimitado en un bloque, y con **tarjetas** en las noticias secundarias. La lectura se hace en **F**: los ojos recorren la parte superior y bajan por el lateral izquierdo.

**C. Web de una sola página**
> Se reconoce una **imagen a pantalla completa (hero)** en la portada, que da impacto visual, y un diseño de **bloques o franjas**, en el que cada sección es una banda distinta que crea una expectativa nueva al desplazarse. La carta usa **tarjetas** y el contacto, un patrón de **columna única** (formulario) o de **pantalla dividida** (formulario | datos).

---

## Paso 10. Estilo visual

### Cómo hacerlo
El temario no lo trata como apartado propio, así que descríbelo **con tus palabras**, apoyándote en lo anterior:
- **Sobrio o llamativo; minimalista o recargado.**
- **Uso del espacio en blanco** (aireado / denso).
- **Esquinas** (redondeadas / rectas), **sombras**, **tipo de imágenes** (fotografía / ilustración).
- **Modelo:** *"El estilo visual es ___ y ___, con ___, lo que transmite ___."*

### Ejemplos
**A. Tienda online**
> Estilo **limpio y funcional**: fondos claros, mucho espacio, esquinas ligeramente redondeadas y fotografías de producto sobre fondo neutro. Prioriza que el producto sea el protagonista y que la compra resulte fácil.

**B. Diario digital**
> Estilo **informativo y dinámico**, de carácter editorial: mucho contenido, imágenes llamativas y uso intensivo del color corporativo. Prioriza la cantidad de información accesible a primera vista sobre la sobriedad.

**C. Web de una sola página**
> Estilo **cálido y cercano**: fotografías grandes, tipografía con serifa en los títulos, esquinas suaves y colores propios del negocio. Transmite calidad artesanal y una atención personal.

---

## Paso 11. Valoración final

### Cómo hacerlo
- **Dos puntos fuertes**, cada uno con el **concepto** que lo justifica (jerarquía, contraste, coherencia...).
- **Un aspecto mejorable** y **cómo lo arreglarías**.
- **Modelo:** *"Como punto fuerte destaco ___ porque ___. Como aspecto mejorable, ___; lo resolvería con ___."*

### Ejemplos
**A. Tienda online**
> **Puntos fuertes:** la jerarquía, que lleva la atención al producto y al botón de compra, y la coherencia visual entre pantallas. **Mejorable:** el menú no indica en qué página está el usuario. Lo resolvería marcando el enlace activo en un color de la paleta, para orientarle.

**B. Diario digital**
> **Puntos fuertes:** la jerarquía por tamaño y posición, y un color reconocible que permite orientarse en una página muy densa. **Mejorable:** la sobrecarga de elementos dificulta decidir a qué prestar atención. Aumentaría el espacio en blanco entre bloques y reduciría los elementos destacados.

**C. Web de una sola página**
> **Puntos fuertes:** el ambiente que logran color, tipografía y fotografía, y un camino claro hacia el contacto. **Mejorable:** si hay muchas tarjetas, la página puede alargarse en el móvil. Las agruparía en pestañas o secciones desplegables para acortar el desplazamiento.

---

## Frases comodín

| Para... | Frase |
|---|---|
| Describir | *"En la parte superior se encuentra ___, que permite ___."* |
| Justificar | *"Esto genera ___ porque ___."* |
| Conectar con el temario | *"Aplica el principio de ___ (jerarquía, proximidad, contraste...)."* |
| Valorar | *"Resulta adecuado para ___ ya que ___."* |
| Proponer mejora | *"Mejoraría ___ mediante ___ para conseguir ___."* |
| Construir | *"Lo maquetaría con un grid de ___ columnas, proporción ___ y hueco de ___ px."* |

## Superficial frente a desarrollado

| Superficial | Desarrollado |
|---|---|
| "La web es azul." | "La paleta es fría (azul y cian) con blanco y negro como neutros; transmite confianza y tecnología." |
| "Tiene un menú arriba." | "El menú, en la cabecera y a la derecha, concentra la navegación principal; el logotipo a la izquierda equilibra la composición." |
| "Hay tarjetas." | "Las tarjetas son idénticas en tamaño y estilo: un patrón modular que facilita escanear el catálogo." |
| "Usa letra bonita." | "Usa una sans-serif de trazo limpio, con jerarquía por tamaño y peso, que mejora la legibilidad." |

## Revisión de 1 minuto antes de entregar

- [ ] ¿Está la **paleta con códigos hex** (no solo "azul y blanco")?
- [ ] ¿Aparece el **nombre de la tipografía** y su clasificación?
- [ ] ¿Hay un apartado de **cómo lo construiría** (grid, proporciones, huecos)?
- [ ] ¿He usado **términos del temario** (jerarquía, proximidad, equilibrio, patrón...)?
- [ ] ¿Cada afirmación se apoya en **algo que se ve** en la página?
- [ ] ¿He incluido **capturas** con el elemento señalado (si el examen lo permite)?

---

## Proyectos como material de práctica

Datos **reales** de tus propios proyectos, para practicar con un análisis completo.

### Chegar e encher (restaurante gallego, una sola página)
| Elemento | Datos |
|---|---|
| **Estructura** | Cabecera (logo + menú de anclas: Inicio, Conócenos, Carta, Contacto), portada con título, lema y dos botones, "Conócenos" con vídeo y tres datos, carta con tarjetas de plato por grupos, contacto con formulario, pie de tres columnas |
| **Paleta** | Azul Atlántico `#0B3C5D` (marca), crema `#F6F0E4`, ámbar `#E8A317` (acciones), tinta `#1F2A33`, gris piedra `#5B6770`, blanco, error `#B3261E` |
| **Tipografía** | **Lora** (serif) en títulos + **Inter** (sans-serif) en texto, etiquetas y botones; jerarquía 40 > 24 > 20 > 16 > 14 |
| **Identidad** | Pulpo camarero en marco circular con la leyenda "Restaurante galego"; versión azul sobre crema y crema sobre azul; nombre y lema en gallego |
| **Construcción** | `flex` en cabecera; `grid` de 2 columnas iguales en Conócenos; `repeat(3, 1fr)` en la carta; `2fr 1fr 1fr` en el pie; `@media` a 992 px y 768 px |
| **Patrones** | Hero + franjas de secciones, tarjetas, formulario en columna |

### KRONO (tienda de relojes, varias pantallas)
| Elemento | Datos |
|---|---|
| **Estructura** | Inicio, catálogo, ficha, carrito, inicio de sesión, registro y estados de la interfaz |
| **Paleta** | Azul marino `#0A1A2F`, cian `#9FEDFC` (acento), blanco `#FFFFFF`, negro `#060000` |
| **Tipografía** | **Allerta** (sans-serif) |
| **Patrones** | Hero con producto, tarjetas de características y de producto, flujo catálogo → ficha → carrito |
| **Mejora señalada por Luis** | Marcar la vista activa en el menú; estados de enlaces |
