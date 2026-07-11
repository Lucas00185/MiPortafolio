//Cambiar modo oscuro y claro
function modoOscuro() {
    let navbar = document.getElementById("menu");
    let boton = document.getElementById("theme-toggle");
    let icon = boton.querySelector("i");

    // Navbar
    navbar.classList.remove("navbar-light", "bg-light");
    navbar.classList.add("navbar-dark", "bg-dark");

    // Tema
    document.body.classList.remove("light-mode");

    // Botón
    boton.classList.remove("btn-outline-dark");
    boton.classList.add("btn-outline-light");

    // Ícono
    icon.classList.remove("bi-moon-fill");
    icon.classList.add("bi-sun-fill");
}

function modoClaro() {
    let navbar = document.getElementById("menu");
    let boton = document.getElementById("theme-toggle");
    let icon = boton.querySelector("i");

    // Navbar
    navbar.classList.remove("navbar-dark", "bg-dark");
    navbar.classList.add("navbar-light", "bg-light");

    // Tema
    document.body.classList.add("light-mode");

    // Botón
    boton.classList.remove("btn-outline-light");
    boton.classList.add("btn-outline-dark");

    // Ícono
    icon.classList.remove("bi-sun-fill");
    icon.classList.add("bi-moon-fill");
}

function cambiarTema() {
    if (document.body.classList.contains("light-mode")) {
        modoOscuro();
    } else {
        modoClaro();
    }
}


//Validación del formulario
function validarFormulario() {
    let nombre = document.getElementById("nombre").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();

    if (nombre == "" || email == "" || mensaje == "") {
        alert("Todos los campos son obligatorios");
        return false;
    }

    return true;
}

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (validarFormulario()) {
        alert("Mensaje enviado correctamente ✅");
        form.reset();
    }
});