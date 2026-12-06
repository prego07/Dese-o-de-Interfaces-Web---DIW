// =====================================================================
// BLOQUE 1: ELEMENTOS Y ESTADO
// =====================================================================
const boton   = document.getElementById('btnDescarga');         // El botón
const relleno = boton.querySelector('.descarga-relleno');       // Capa de progreso
const icono   = boton.querySelector('.descarga-icono');         // Flecha / check
const texto   = boton.querySelector('.descarga-texto');         // Texto del botón

let ocupado = false;                                            // true mientras dura la animación (evita pulsar dos veces)

// =====================================================================
// BLOQUE 2: FUNCIÓN QUE SIMULA LA DESCARGA
// =====================================================================
function descargar() {
    if (ocupado) return;                                        // Si ya está descargando, no hace nada
    ocupado = true;                                             // Marca como ocupado
    boton.classList.add('cargando');                            // CSS: flecha cayendo
    let progreso = 0;                                           // Porcentaje inicial

    const reloj = setInterval(() => {                           // Cada 40 ms...
        progreso += 1;                                          // ...sube 1%
        relleno.style.width = progreso + '%';                   // Ancho del relleno = porcentaje
        texto.textContent = 'Descargando ' + progreso + '%';    // Texto con el porcentaje

        if (progreso >= 100) {                                  // Al llegar al 100%
            clearInterval(reloj);                               // Para el contador
            terminar();                                         // Pasa al estado final
        }
    }, 40);                                                     // 100 pasos x 40 ms = 4 segundos
}

// =====================================================================
// BLOQUE 3: ESTADO FINAL Y REINICIO
// =====================================================================
function terminar() {
    boton.classList.remove('cargando');                         // Quita la animación de la flecha
    boton.classList.add('hecho');                               // CSS: botón verde con rebote
    icono.innerHTML = '&#10003;';                               // La flecha se cambia por un check
    texto.textContent = '¡Listo!';                              // Texto final

    setTimeout(reiniciar, 2500);                                // A los 2,5 s vuelve al principio
}

function reiniciar() {
    boton.classList.remove('hecho');                            // Quita el estado verde
    relleno.style.width = '0';                                  // Vacía el relleno
    icono.innerHTML = '&#11015;';                               // Vuelve la flecha
    texto.textContent = 'Descargar';                            // Vuelve el texto original
    ocupado = false;                                            // Permite pulsar otra vez
}

// =====================================================================
// BLOQUE 4: EVENTO (qué pasa al pulsar)
// =====================================================================
boton.addEventListener('click', descargar);                     // Al hacer clic, ejecuta descargar()
