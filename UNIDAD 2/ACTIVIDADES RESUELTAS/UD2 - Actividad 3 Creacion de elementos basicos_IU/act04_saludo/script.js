// BLOQUE 1: ELEMENTOS
const nombre    = document.getElementById('nombre');     // Campo Nombre
const apellidos = document.getElementById('apellidos');  // Campo Apellidos
const btn       = document.getElementById('btn');        // Botón Enviar
const salida    = document.getElementById('salida');     // Zona del saludo

// BLOQUE 2: EVENTO
btn.addEventListener('click', () => {
    const completo = (nombre.value + ' ' + apellidos.value).trim(); // Une nombre y apellidos
    if (completo === '') {                              // Si no hay nada escrito...
        salida.textContent = 'Escribe tu nombre y apellidos.'; // ...avisa
        return;                                         // ...y no sigue
    }
    salida.textContent = 'Hola, ' + completo + '. ¡Bienvenido!'; // Saludo personalizado (textContent: seguro)
});
