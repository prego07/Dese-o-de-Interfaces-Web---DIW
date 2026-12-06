// ===== FORMULARIO DE CONTACTO =====
// document.getElementById("...") es llamar a alguien por el id que pusimos en el HTML
const formulario = document.getElementById("formulario-contacto");
const campoNombre = document.getElementById("nombre");
const campoEmail = document.getElementById("email");
const campoMensaje = document.getElementById("mensaje");
const mensajeExito = document.getElementById("mensaje-exito");

// Funciones -> las definimos una vez y la usamos las veces que haga falta
// mostrarError escribe el texto del aviso en el párrafo rojo de ese campo (textContent) 
// y le pone la clase campo-invalido a la caja que lo envuelve (parentElement es "el padre", 
// el <div class="campo">). Esa clase es la que activa el borde rojo que ya dejamos en el CSS.

function mostrarError(campo, idError, texto) {
  document.getElementById(idError).textContent = texto;
  campo.parentElement.classList.add("campo-invalido");
}


// limpiarError hace lo contrario: vacía el aviso y quita la clase.
function limpiarError(campo, idError) {
  document.getElementById(idError).textContent = "";
  campo.parentElement.classList.remove("campo-invalido");
}

// cuando alguien envíe este formulario, ejecuta lo que hay dentro.
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  let todoCorrecto = true;    // interruptor: empieza en true y si hay fallo, lo bajamos a false.
  mensajeExito.hidden = true;




  // --- Nombre ---
  const nombre = campoNombre.value.trim();  // .value es lo que ha escrito el usuario, y .trim() quita los espacios de principio y final
  if (nombre === "") {
    mostrarError(campoNombre, "error-nombre", "Escribe tu nombre.");
    todoCorrecto = false;
  } else {
    limpiarError(campoNombre, "error-nombre");
  }

  // --- Email ---
  const email = campoEmail.value.trim();
  const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  // plantilla cómo debe verse. Dice: "algo, una @, algo, un punto, algo"
  if (email === "") {
    mostrarError(campoEmail, "error-email", "Escribe tu email.");
    todoCorrecto = false;
  } else if (!patronEmail.test(email)) {
    mostrarError(campoEmail, "error-email", "El email no es válido. Ejemplo: nombre@correo.com");
    todoCorrecto = false;
  } else {
    limpiarError(campoEmail, "error-email");
  }

  // --- Mensaje ---
  const mensaje = campoMensaje.value.trim();
  if (mensaje.length < 10) {
    mostrarError(campoMensaje, "error-mensaje", "El mensaje debe tener al menos 10 caracteres.");
    todoCorrecto = false;
  } else {
    limpiarError(campoMensaje, "error-mensaje");
  }

  // --- Resultado ---
  // Al final, si el interruptor sigue en true, 
  // enseñamos el mensaje verde (hidden = false) y vaciamos el formulario con reset().
  if (todoCorrecto) {
    mensajeExito.hidden = false;
    formulario.reset();
  }
});

