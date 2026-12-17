const formulario = document.getElementById("form-contacto");
const modal = document.getElementById("modal-errores");
const listaErrores = document.getElementById("lista-errores");
const btnCerrar = document.getElementById("cerrar-modal");

formulario.addEventListener("submit", function (evento) {
    // Evita el envío automático para validar primero
    evento.preventDefault();

    const errores = [];

    // Validar campos básicos existentes
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nombre === "") {
        errores.push("Ingresa tu nombre.");
    }
    if (!regexCorreo.test(correo)) {
        errores.push("Ingresa un correo electrónico válido.");
    }
    if (mensaje === "") {
        errores.push("Escribe un mensaje.");
    }

    // Validar que se elija 1 radio (choice)
    const radioSeleccionado = document.querySelector('input[name="respuesta"]:checked');
    if (!radioSeleccionado) {
        errores.push("Selecciona 1 opción en la forma de respuesta.");
    }

    // Validar que se elijan al menos 2 checkboxes
    const checkboxesMarcados = document.querySelectorAll('input[name="intereses"]:checked');
    if (checkboxesMarcados.length < 2) {
        errores.push("Selecciona al menos 2 temas de interés.");
    }

    // Si hay errores, llenar y mostrar el modal
    if (errores.length > 0) {
        listaErrores.innerHTML = "";
        errores.forEach(function (error) {
            const item = document.createElement("li");
            item.textContent = error;
            listaErrores.appendChild(item);
        });
        modal.showModal();
        return;
    }

    // Si todo es válido, envía el formulario (o puedes mostrar confirmación)
    alert("Formulario enviado correctamente.");
    formulario.reset();
});

// Cerrar el modal al hacer clic en "Entendido"
btnCerrar.addEventListener("click", function () {
    modal.close();
});