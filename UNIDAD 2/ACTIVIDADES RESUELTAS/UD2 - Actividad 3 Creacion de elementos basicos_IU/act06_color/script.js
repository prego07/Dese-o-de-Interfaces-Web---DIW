// BLOQUE 1: ELEMENTOS
const select  = document.getElementById('color');      // Menú desplegable
const btn     = document.getElementById('btn');        // Botón
const salida  = document.getElementById('salida');     // Texto con el color
const muestra = document.getElementById('muestra');    // Cuadro de color

// BLOQUE 2: TABLA DE COLORES (nombre → código CSS)
const colores = { Rojo: '#dc2626', Verde: '#16a34a', Azul: '#2563eb' };

// BLOQUE 3: EVENTO
btn.addEventListener('click', () => {
    const elegido = select.value;                      // Valor de la opción seleccionada
    if (elegido === '') {                              // Si no ha elegido nada...
        salida.textContent = 'Selecciona un color.';   // ...avisa
        muestra.style.backgroundColor = '';            // ...y limpia el cuadro
        return;                                        // ...y termina
    }
    salida.textContent = 'Color seleccionado: ' + elegido;   // Muestra el nombre
    muestra.style.backgroundColor = colores[elegido];        // Pinta el cuadro con ese color
});
