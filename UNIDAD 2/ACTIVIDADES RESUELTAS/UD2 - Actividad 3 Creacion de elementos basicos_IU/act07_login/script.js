// BLOQUE 1: ELEMENTOS
const formulario = document.getElementById('formulario'); // Formulario
const usuario    = document.getElementById('usuario');    // Campo usuario
const clave      = document.getElementById('clave');      // Campo contraseña
const salida     = document.getElementById('salida');     // Aviso en pantalla

// BLOQUE 2: EVENTO
formulario.addEventListener('submit', (evento) => {       // Al enviar el formulario...
    evento.preventDefault();                              // ...evita que la página se recargue
    console.log('Usuario:', usuario.value);               // Muestra el usuario en la consola
    console.log('Contraseña:', '•'.repeat(clave.value.length)); // Contraseña OCULTA (nunca se escribe una contraseña real en la consola)
    salida.textContent = 'Datos mostrados en la consola (F12).'; // Aviso en pantalla
});
