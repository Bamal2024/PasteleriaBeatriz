// funciones.js

// Agrega un comentario adicional al formulario
function anadeComentario() {
    const input = document.getElementById("txtComentario");
    const texto = input.value.trim();

    if (texto === "") return;

    const li = document.createElement("li");
    li.textContent = texto;

    // Botón de eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.style.marginLeft = "10px";
    btnEliminar.onclick = function () {
        li.remove();
        actualizarComentarios();
    };

    li.appendChild(btnEliminar);
    document.getElementById("lista-comentarios").appendChild(li);

    input.value = "";
    actualizarComentarios();
}

// Función que actualiza el campo oculto con todos los comentarios actuales
function actualizarComentarios() {
    const lista = document.getElementById("lista-comentarios");
    const comentarios = [];

    for (let i = 0; i < lista.children.length; i++) {
        const li = lista.children[i];
        const texto = li.firstChild.textContent; // Solo el texto, sin el botón
        comentarios.push(texto);
    }

    document.getElementById("comentarios").value = comentarios.join("; ");
}

// Mostrar y ocultar Razones deliciosas
function toggleElemento(idElemento) {
    let el = document.getElementById(idElemento);
    if (el.style.display === "none") {
        el.style.display = "block";
    } else {
        el.style.display = "none";
    }
}

// Leer más / Leer menos en sobre-nosotros
function toggleLeerMas(idTexto, idBoton) {
    let texto = document.getElementById(idTexto);
    let boton = document.getElementById(idBoton);

    if (texto.style.display === "none") {
        texto.style.display = "inline";
        boton.textContent = "Leer menos...";
    } else {
        texto.style.display = "none";
        boton.textContent = "Leer más...";
    }
}
