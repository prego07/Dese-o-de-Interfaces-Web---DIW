// BLOQUE 1: ELEMENTOS
const enlaces   = document.querySelectorAll('.barra a');   // Los tres enlaces de la barra
const secciones = document.querySelectorAll('.contenido'); // Las tres secciones de contenido

// BLOQUE 2: FUNCIÓN QUE CAMBIA DE SECCIÓN
function mostrar(id) {
    secciones.forEach(s => { s.hidden = (s.id !== id); }); // Oculta todas menos la elegida
    enlaces.forEach(a => {                                 // Recorre los enlaces
        if (a.getAttribute('href') === '#' + id) {         // El que apunta a la sección elegida...
            a.setAttribute('aria-current', 'page');        // ...se marca como activo (el CSS lo destaca)
        } else {
            a.removeAttribute('aria-current');             // Los demás pierden la marca
        }
    });
}

// BLOQUE 3: EVENTOS
enlaces.forEach(a => {
    a.addEventListener('click', (evento) => {              // Al hacer clic en un enlace...
        evento.preventDefault();                           // ...evita el salto de la página
        mostrar(a.getAttribute('href').slice(1));          // ...y muestra su sección (quita el "#" del href)
    });
});
