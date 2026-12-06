// BLOQUE 1: ELEMENTOS
const btn    = document.getElementById('btn');         // Botón
const salida = document.getElementById('salida');      // Zona del mensaje

// BLOQUE 2: EVENTO
btn.addEventListener('click', () => {
    const respuesta = prompt('¿Cuántos años tienes?'); // Ventana que pide un dato (devuelve texto o null)
    if (respuesta === null) return;                    // Si pulsa Cancelar, no hace nada
    const edad = Number(respuesta);                    // Convierte el texto a número
    if (respuesta.trim() === '' || Number.isNaN(edad) || edad < 0 || edad > 120) { // Comprueba que sea una edad válida
        alert('Introduce una edad válida (un número entre 0 y 120).'); // Ventana de aviso
        return;                                        // Termina
    }
    alert('Tienes ' + edad + ' años.');                // Ventana con la edad
    salida.textContent = 'Edad introducida: ' + edad;  // Y también en la página
});
