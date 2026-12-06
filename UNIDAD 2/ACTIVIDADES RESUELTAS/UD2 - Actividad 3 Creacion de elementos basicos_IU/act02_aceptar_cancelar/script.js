// BLOQUE 1: ELEMENTOS
const btnAceptar  = document.getElementById('btnAceptar');   // Botón Aceptar
const btnCancelar = document.getElementById('btnCancelar');  // Botón Cancelar
const salida      = document.getElementById('salida');       // Aviso en pantalla

// BLOQUE 2: FUNCIÓN COMÚN (evita repetir código)
function avisar(mensaje) {
    console.log(mensaje);                              // Escribe en la consola
    salida.textContent = mensaje;                      // Y lo muestra en la página
}

// BLOQUE 3: EVENTOS
btnAceptar.addEventListener('click', () => avisar('Aceptado'));    // Aceptar → "Aceptado"
btnCancelar.addEventListener('click', () => avisar('Cancelado'));  // Cancelar → "Cancelado"
