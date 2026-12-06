# Sacar colores y tipografías de una web


## 1. Colores con F12

### Método A: desde el CSS (el más preciso)
1. **Clic derecho** sobre el elemento → **Inspeccionar** 
2. Pestaña **Styles** (Estilos). Busca:
   - `background-color:` → el color de **fondo**
   - `color:` → el color del **texto**
   - `border-color:` → el color del **borde**
3. **Clic en el cuadradito de color** que hay junto al valor. Se abre el selector.
4. Si el valor sale como `rgb(...)`, cambia el formato con las **flechitas arriba/abajo** del selector (o **Shift + clic** en el cuadradito) hasta ver el **hexadecimal** con `#`.

### Método B: el cuentagotas (para fotos, degradados o banners)
1. Abre el selector de color como en el método A (paso 3).
2. Pulsa el icono de **pipeta**, **abajo a la izquierda** del selector.
3. **Haz clic en cualquier punto de la página**: te da el color de ese píxel.



### Ficha para anotar la paleta

| Rol | Hex | Dónde se usa |
|---|---|---|
| Principal | `#______` | Logotipo, menú, fondos grandes |
| Secundario | `#______` | |
| Acento | `#______` | Botones y llamadas a la acción |
| Fondo | `#______` | |
| Texto | `#______` | |

---

## 2. Colores desde una imagen (webs externas)

Útil cuando tienes una **captura de pantalla** o una foto y quieres sacar sus colores.

| Web | Para qué sirve | Cómo se usa |
|---|---|---|
| **imagecolorpicker.com** | Sacar el código de **un píxel concreto** de una imagen | Sube la imagen (o pégala), pasa el ratón por encima y haz clic en el punto que quieras: te da el **HEX** y el **RGB** |
| **color.adobe.com** | Sacar una **paleta completa** de una imagen | Entra en la sección **Extract** (Extraer), sube la imagen y te devuelve **5 colores** con sus códigos hexadecimales |


---

## 3. Tipografía con F12

### Pasos
1. **Selecciona el texto** (clic derecho → Inspeccionar, o el icono del cursor).
2. Pestaña **Computed** (Calculado). Escribe `font` en el cuadro **Filter**.
3. Anota:

| Propiedad | Qué te dice | Ejemplo |
|---|---|---|
| `font-family` | **Fuente** (cuenta la **primera**; el resto son repuestos) | `SanaSans, sans-serif` |
| `font-size` | **Tamaño** en píxeles | `16px` |
| `font-weight` | **Peso**: 400 normal, 600 semibold, 700 negrita | `600` |
| `line-height` | **Interlineado** | `normal` (≈ 1,2 × el tamaño) |
| `color` | **Color del texto** | `rgb(10, 10, 10)` = `#0A0A0A` |

4. **Confirma qué fuente se pinta de verdad:** baja al final de **Computed** y busca **Rendered Fonts** (Fuentes representadas).

### Cómo la clasificas
- **Sans-serif:** sin remates en los extremos de las letras.
- **Serif:** con remates (las "patitas").
- **Script:** imita la letra manuscrita.
- **Display:** decorativa, para títulos llamativos.
- La **última palabra** de `font-family` (`serif`, `sans-serif`...) también te lo indica.

### Consejos
- **En Styles verás tamaños en `rem`.** No sirven para el análisis; en **Computed** salen ya en **píxeles**.
- Si en **Styles** no aparece `font-family`, es que el texto la **hereda** de un elemento padre. En **Computed** siempre está.
- **Haz esto con tres textos** (título, subtítulo, texto normal) para sacar la **jerarquía**:

| Nivel | Tamaño | Peso |
|---|---|---|
| Titular | ___ px | ___ |
| Subtítulo / menú | ___ px | ___ |
| Texto normal | ___ px | ___ |

**Frase modelo:** *"Emplea la tipografía ___ (___) con una jerarquía basada en tamaño y peso: titulares de ___ px en ___, y texto de ___ px en ___."*

---

## 4. Si F12 no funciona (plan B)

| Necesito | Alternativa |
|---|---|
| Un color | Captura de pantalla (**Windows + Shift + S**) → **imagecolorpicker.com** o **color.adobe.com** |
| Un color (otra vía) | Pega la captura en **Figma** y usa el **cuentagotas** en el relleno de una forma |
| La fuente | Código fuente de la página (**Ctrl + U**) y busca `font-family` o el enlace de `fonts.googleapis.com` |

