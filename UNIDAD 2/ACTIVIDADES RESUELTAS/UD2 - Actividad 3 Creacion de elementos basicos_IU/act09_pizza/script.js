// BLOQUE 1: ELEMENTOS
const btn    = document.getElementById('btn');         // Botón Ordenar
const salida = document.getElementById('salida');      // Zona del resultado

// BLOQUE 2: EVENTO
btn.addEventListener('click', () => {
    const marcadas = document.querySelectorAll('input[name="ing"]:checked'); // TODAS las casillas marcadas
    const lista = Array.from(marcadas).map(c => c.value); // Convierte a lista de textos: ["Queso extra", ...]
    if (lista.length === 0) {                          // Si no hay ninguna...
        salida.textContent = 'Pizza sin ingredientes extra.'; // ...lo dice
        return;                                        // ...y termina
    }
    salida.textContent = 'Tu pizza lleva: ' + lista.join(', ') + '.'; // Une los ingredientes con comas
});
