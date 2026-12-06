// BLOQUE 1: ELEMENTOS
const btn    = document.getElementById('btn');         // Botón Confirmar
const salida = document.getElementById('salida');      // Zona del resultado

// BLOQUE 2: EVENTO
btn.addEventListener('click', () => {
    const marcado = document.querySelector('input[name="pago"]:checked'); // Busca la opción marcada (o null)
    if (!marcado) {                                    // Si no hay ninguna...
        salida.textContent = 'Selecciona un método de pago.'; // ...avisa
        return;                                        // ...y termina
    }
    salida.textContent = 'Método de pago: ' + marcado.value;  // Muestra el método elegido
});
