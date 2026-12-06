// BLOQUE 1: ELEMENTOS
const btn = document.getElementById('btn');            // Botón
const salida = document.getElementById('salida');      // Párrafo de aviso

// BLOQUE 2: EVENTO
btn.addEventListener('click', () => {                  // Al hacer clic...
    console.log('Botón pulsado');                      // ...mensaje en la CONSOLA (F12 > Consola)
    salida.textContent = 'Mensaje enviado a la consola (F12).'; // Aviso visible en la página
});
