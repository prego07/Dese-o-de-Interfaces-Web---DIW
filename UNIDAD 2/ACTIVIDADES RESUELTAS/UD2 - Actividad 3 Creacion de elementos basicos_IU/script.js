// BLOQUE 1: ELEMENTOS
const select   = document.getElementById('actividad');    // Menú de actividades
const btnCarga = document.getElementById('btnCargar');    // Botón Cargar
const visor    = document.getElementById('visor');        // Zona de contenido (iframe)

// BLOQUE 2: CARGAR LA ACTIVIDAD ELEGIDA
function cargar() {
    visor.src = select.value + '/index.html';              // Pone en el iframe la página de la actividad
}

// BLOQUE 3: EVENTOS
btnCarga.addEventListener('click', cargar);                // Al pulsar el botón, carga
select.addEventListener('change', cargar);                 // (Extra) también al cambiar la opción

// BLOQUE 4: ESTADO INICIAL
cargar();                                                  // Carga la primera actividad al abrir la página
