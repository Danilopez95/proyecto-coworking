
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
let tareaEditando = null;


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

    // Indicar que vamos a crear una tarea nueva
    tareaEditando = null;

    // Limpiar los campos
    formularioTarea.reset();

    // Cambiar el texto del botón
    formularioTarea.querySelector("button[type='submit']").textContent = "Crear";

    // Mostrar el formulario
    fondoFormulario.classList.remove("oculto");

});


// CERRAR FORMULARIO

cancelarFormulario.addEventListener("click", function() {

    // Cerrar el formulario
    fondoFormulario.classList.add("oculto");

    // Limpiar los campos
    formularioTarea.reset();

    // Cancelar la edición
    tareaEditando = null;

    // Dejar el botón preparado para crear
    formularioTarea.querySelector("button[type='submit']").textContent = "Crear";

});


// CREAR O EDITAR TAREA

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

        // Comprobar si estamos creando o editando una tarea
        if (tareaEditando === null) {

            // Crear una tarea nueva
            const tarea = {
                nombre: nombre.trim(),
                fecha: fecha,
                notas: notas,
                prioridad: prioridad,
                completada: false
            };

            // Añadir tarea al array
            tareas.push(tarea);

        } else {

            // Modificar la tarea existente
            tareaEditando.nombre = nombre.trim();
            tareaEditando.fecha = fecha;
            tareaEditando.notas = notas;
            tareaEditando.prioridad = prioridad;

            // Terminar la edición
            tareaEditando = null;

        }

        // Guardar tareas en localStorage
        localStorage.setItem("tareas", JSON.stringify(tareas));

        // Actualizar la lista
        mostrarTareas();

        // Limpiar y cerrar formulario
        formularioTarea.reset();
        fondoFormulario.classList.add("oculto");

        // Volver a poner el botón en modo creación
        formularioTarea.querySelector("button[type='submit']").textContent = "Crear";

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

            // CREAR BOTON EDITAR

            const botonEditar = document.createElement("button");
            botonEditar.textContent = "Editar";
            botonEditar.classList.add("boton-editar");
            botonEditar.type = "button";

            // EDITAR TAREA

            botonEditar.addEventListener("click", function() {

                // Guardar la tarea que estamos editando
                tareaEditando = tarea;

                // Cambiar el texto del botón
                formularioTarea.querySelector("button[type='submit']").textContent = "Guardar cambios";

                // Abrir el formulario
                fondoFormulario.classList.remove("oculto");

                // Rellenar los campos con los datos de la tarea
                document.getElementById("nombreTarea").value = tarea.nombre;
                document.getElementById("fechaTarea").value = tarea.fecha;
                document.getElementById("notasTarea").value = tarea.notas || "";
                document.getElementById("prioridadTarea").value = tarea.prioridad;

            });

                        // CREAR BOTON ELIMINAR

            const botonEliminar = document.createElement("button");
            botonEliminar.textContent = "Eliminar";
            botonEliminar.classList.add("boton-eliminar");
            botonEliminar.type = "button";

            
            // ELIMINAR TAREA

            botonEliminar.addEventListener("click", function() {

                // Preguntar si queremos eliminar la tarea
                let confirmar = confirm("¿Seguro que quieres eliminar esta tarea?");

                if (confirmar === true) {

                    // Eliminar la tarea del array
                    tareas.splice(i, 1);

                    // Guardar los cambios
                    localStorage.setItem("tareas", JSON.stringify(tareas));

                    // Actualizar la lista
                    mostrarTareas();
                }

            });

            // Añadir elementos a la tarea
            elementoTarea.appendChild(checkbox);
            elementoTarea.appendChild(elementoNombre);
            elementoTarea.appendChild(elementoPrioridad);
            elementoTarea.appendChild(elementoFecha);
            elementoTarea.appendChild(botonEditar);
            elementoTarea.appendChild(botonEliminar);

            // Añadir tarea a la lista
            listaTareas.appendChild(elementoTarea);

        }
    }
}


// MOSTRAR LAS TAREAS AL CARGAR LA PÁGINA

mostrarTareas();
