
//---------------------------------------------- FORMULARIO FLOTANTE ---------------------------------------------//

// OBTENER ELEMENTOS DEL HTML

const abrirFormulario = document.getElementById("abrirFormulario");
const fondoFormulario = document.getElementById("fondoFormulario");
const cancelarFormulario = document.getElementById("cancelarFormulario");
const formularioTarea = document.getElementById("formularioTarea");
const listaTareas = document.getElementById("listaTareas");

const botonTodas = document.getElementById("botonTodas");
const botonPendientes = document.getElementById("botonPendientes");
const botonCompletadas = document.getElementById("botonCompletadas");
const buscarTareas = document.getElementById("buscarTareas");


// ARRAY DE TAREAS

let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
let filtroActual = "todas";


// BOTON TODAS

botonTodas.addEventListener("click", function() {

    filtroActual = "todas";
    mostrarTareas();

});


// BOTON PENDIENTES

botonPendientes.addEventListener("click", function() {

    filtroActual = "pendientes";
    mostrarTareas();

});


// BOTON COMPLETADAS

botonCompletadas.addEventListener("click", function() {

    filtroActual = "completadas";
    mostrarTareas();

});


// BUSCAR TAREAS

buscarTareas.addEventListener("input", function() {

    mostrarTareas();

});


// ABRIR FORMULARIO

abrirFormulario.addEventListener("click", function() {

    fondoFormulario.classList.remove("oculto");

});


// CERRAR FORMULARIO

cancelarFormulario.addEventListener("click", function() {

    fondoFormulario.classList.add("oculto");
    formularioTarea.reset();

});


// CREAR NUEVA TAREA

formularioTarea.addEventListener("submit", function(event) {

    event.preventDefault();

    // Obtener los datos
    let nombre = document.getElementById("nombreTarea").value;
    let fecha = document.getElementById("fechaTarea").value;
    let notas = document.getElementById("notasTarea").value;
    let prioridad = document.getElementById("prioridadTarea").value;

    // Validar los campos
    if (nombre.trim() === "" || fecha === "") {

        alert("Por favor, rellena los campos obligatorios.");

    } else {

        // Crear objeto tarea
        const tarea = {
            nombre: nombre.trim(),
            fecha: fecha,
            notas: notas,
            prioridad: prioridad,
            completada: false
        };

        // Guardar tarea en el array
        tareas.push(tarea);

        // Guardar tareas en localStorage
        localStorage.setItem("tareas", JSON.stringify(tareas));

        // Actualizar la lista
        mostrarTareas();

        // Limpiar y cerrar formulario
        formularioTarea.reset();
        fondoFormulario.classList.add("oculto");
    }

});


// MOSTRAR LAS TAREAS

function mostrarTareas() {

    // Limpiar la lista
    listaTareas.innerHTML = "";

    // Obtener el texto del buscador
    let texto = buscarTareas.value.toLowerCase().trim();

    // Cambiar el botón activo
    botonTodas.classList.remove("activo");
    botonPendientes.classList.remove("activo");
    botonCompletadas.classList.remove("activo");

    if (filtroActual === "todas") {
        botonTodas.classList.add("activo");
    } else if (filtroActual === "pendientes") {
        botonPendientes.classList.add("activo");
    } else {
        botonCompletadas.classList.add("activo");
    }

    // Recorrer las tareas
    for (let i = 0; i < tareas.length; i++) {

        let tarea = tareas[i];

        // Comprobar el filtro y el buscador
        let mostrar = false;

        if (filtroActual === "todas") {
            mostrar = true;
        } else if (filtroActual === "pendientes" && tarea.completada === false) {
            mostrar = true;
        } else if (filtroActual === "completadas" && tarea.completada === true) {
            mostrar = true;
        }

        // Comprobar si el nombre coincide con la búsqueda
        if (tarea.nombre.toLowerCase().includes(texto) === false) {
            mostrar = false;
        }

        // Mostrar solamente las tareas que cumplen las condiciones
        if (mostrar === true) {

            // Crear elemento de la lista
            const elementoTarea = document.createElement("li");

            // Crear checkbox
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = tarea.completada;

            // COMPLETAR TAREA
            checkbox.addEventListener("change", function() {

                // Actualizar el estado de la tarea
                tarea.completada = checkbox.checked;

                // Guardar los cambios
                localStorage.setItem("tareas", JSON.stringify(tareas));

                // Actualizar la lista
                mostrarTareas();

            });

            // Crear nombre
            const elementoNombre = document.createElement("span");
            elementoNombre.textContent = tarea.nombre;
            elementoNombre.classList.add("nombre-tarea");

            // Tachar el nombre si está completada
            if (tarea.completada === true) {
                elementoNombre.classList.add("completada");
            }

            // Crear prioridad
            const elementoPrioridad = document.createElement("span");
            elementoPrioridad.textContent = tarea.prioridad;
            elementoPrioridad.classList.add("prioridad");

            // Color según prioridad
            if (tarea.prioridad === "Alta") {
                elementoPrioridad.classList.add("alta");
            } else if (tarea.prioridad === "Media") {
                elementoPrioridad.classList.add("media");
            } else {
                elementoPrioridad.classList.add("baja");
            }

            // Crear fecha
            const elementoFecha = document.createElement("span");
            elementoFecha.textContent = tarea.fecha;
            elementoFecha.classList.add("fecha-tarea");

            // Añadir elementos a la tarea
            elementoTarea.appendChild(checkbox);
            elementoTarea.appendChild(elementoNombre);
            elementoTarea.appendChild(elementoPrioridad);
            elementoTarea.appendChild(elementoFecha);

            // Añadir tarea a la lista
            listaTareas.appendChild(elementoTarea);

        }
    }
}


// MOSTRAR LAS TAREAS AL CARGAR LA PÁGINA

mostrarTareas();