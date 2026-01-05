// eventos.js
// Agrandar imagenes del catalogo al pasar el mouse encima

document.querySelectorAll(".imagen-producto").forEach(imagen => {
    imagen.addEventListener("mouseover", () => {
        imagen.style.transform = "scale(1.3)";
        imagen.style.transition = "transform 0.3s ease";
    });
    imagen.addEventListener("mouseout", () => {
        imagen.style.transform = "scale(1)";
    });
});