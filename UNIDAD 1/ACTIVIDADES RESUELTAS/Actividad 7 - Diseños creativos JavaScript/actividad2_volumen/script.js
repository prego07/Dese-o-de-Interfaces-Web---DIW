// =====================================================================
// BLOQUE 1: ELEMENTOS DE LA PÁGINA
// =====================================================================
const panel       = document.querySelector('.panel');      // Tarjeta (para añadir clases de estado)
const nivel       = document.getElementById('nivel');      // Barra vertical que sube y baja
const numero      = document.getElementById('numero');     // Número visible
const deslizador  = document.getElementById('deslizador'); // Control horizontal
const btnSonido   = document.getElementById('btnSonido');  // Botón "Probar sonido"
const btnMute     = document.getElementById('btnMute');    // Botón "Silenciar"

let volumen = 50;                                          // Volumen real 0-100
let silenciado = false;                                    // ¿Está en silencio?

// =====================================================================
// BLOQUE 2: ACTUALIZAR LA INTERFAZ
// =====================================================================
function pintar() {
    nivel.style.height = volumen + '%';                    // La barra vertical sube hasta el volumen
    numero.textContent = volumen;                          // Muestra el número
}

// =====================================================================
// BLOQUE 3: EL DESLIZADOR "AL REVÉS" (la gracia del ejercicio)
// =====================================================================
deslizador.addEventListener('input', () => {              // Cada vez que se mueve el control...
    volumen = 100 - Number(deslizador.value);              // ...el volumen es lo CONTRARIO: derecha = silencio, izquierda = fuerte
    pintar();                                              // Actualiza barra y número
});

// =====================================================================
// BLOQUE 4: PROBAR SONIDO (demuestra que funciona de verdad)
// =====================================================================
let audio;                                                 // Contexto de audio (se crea al primer clic)

btnSonido.addEventListener('click', () => {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)(); // Crea el audio una sola vez
    const oscilador = audio.createOscillator();            // Generador de tono
    const ganancia  = audio.createGain();                  // Control de volumen del sonido
    oscilador.frequency.value = 440;                       // Nota La (440 Hz)
    ganancia.gain.value = silenciado ? 0 : volumen / 100 * 0.3; // Volumen real (0.3 = tope para no asustar)
    oscilador.connect(ganancia).connect(audio.destination);// Oscilador → volumen → altavoz
    oscilador.start();                                     // Empieza el pitido
    oscilador.stop(audio.currentTime + 0.6);               // Dura 0,6 segundos

    panel.classList.add('suena');                          // CSS: la barra vibra
    setTimeout(() => panel.classList.remove('suena'), 1000); // Quita la clase para poder repetir
});

// =====================================================================
// BLOQUE 5: SILENCIAR / ACTIVAR
// =====================================================================
btnMute.addEventListener('click', () => {
    silenciado = !silenciado;                              // Cambia entre true y false
    panel.classList.toggle('muteado', silenciado);         // CSS: gris y tachado si está en silencio
    btnMute.textContent = silenciado ? 'Activar' : 'Silenciar'; // Cambia el texto del botón
    btnMute.setAttribute('aria-pressed', silenciado);      // Informa a lectores de pantalla

    panel.classList.add('agitar');                         // CSS: sacudida del panel
    setTimeout(() => panel.classList.remove('agitar'), 400); // Quita la clase al terminar
});

// =====================================================================
// BLOQUE 6: ESTADO INICIAL
// =====================================================================
pintar();                                                  // Dibuja el volumen inicial (50)
