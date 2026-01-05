// validaciones.js

// Valida que el email tenga formato correcto
function esEmailValido(email) {
    let regex = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
    return regex.test(email);
}

// Valida que el telefono tenga formato valido

function esTelefonoValido(telefono) {
    let regex = /^569\d{8}$/;
    return regex.test(telefono);
}

// Valida que un campo no esté vacío
function campoNoVacio(valor) {
    return valor.trim() !== "";
}

// Ejemplo de validación completa
function validarFormulario() {
    const email = document.getElementById("email").value;
    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;

    let errores = [];

    if (!esEmailValido(email)) {
        errores.push("El correo electrónico no es válido. corrija el formato");
    }
    if (!campoNoVacio(nombre)) {
        errores.push("El nombre no puede estar vacío.");
    }
    if (!esTelefonoValido(telefono)) {
        errores.push("El número de teléfono debe tener el formato 569XXXXXXXX.");
    }

    const contenedorErrores = document.getElementById("errores");
    contenedorErrores.innerHTML = "";

    if (errores.length > 0) {
        errores.forEach(error => {
            const li = document.createElement("li");
            li.textContent = error;
            contenedorErrores.appendChild(li);
        });
        return false;
    }
    return true;
}

// Asociar el evento de validación al formulario
window.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector("form");
    // o document.forms[0]
    formulario.addEventListener("submit", function (event) {
        if (!validarFormulario()) {
            event.preventDefault();
        }
    });
});