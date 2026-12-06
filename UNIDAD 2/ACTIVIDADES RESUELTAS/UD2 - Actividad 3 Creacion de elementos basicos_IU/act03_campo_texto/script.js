// BLOQUE 1: ELEMENTOS
const campo  = document.getElementById('nombre');      // Campo de texto
const btn    = document.getElementById('btn');         // Botón
const salida = document.getElementById('salida');      // Aviso en pantalla

// BLOQUE 2: EVENTO
btn.addEventListener('click', () => {                  // Al hacer clic...
    const nombre = campo.value.trim();                 // ...lee el texto (trim quita espacios sobrantes)
    console.log(nombre);                               // Lo muestra en la CONSOLA
    salida.textContent = nombre ? 'Nombre mostrado en la consola.' : 'Escribe tu nombre primero.'; // Aviso
});
