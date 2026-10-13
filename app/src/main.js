
import "./style.css";

const formulario = document.getElementById("formularioTarea");
const nombreTarea = document.getElementById("nombreTarea");
const listaTareas = document.getElementById("listaTareas");

// Recuperamos las tareas guardadas o creamos un array vacío
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

// Mostrar las tareas
function mostrarTareas() {
    listaTareas.innerHTML = "";

    tareas.forEach(function(tarea) {
        const li = document.createElement("li");
        li.textContent = tarea.nombre;
        listaTareas.appendChild(li);
    });
}

// Crear una nueva tarea
function crearTarea(evento) {
    evento.preventDefault();

    const nombre = nombreTarea.value.trim();

    if (nombre === "") {
        return;
    }

    const tarea = {
        id: Date.now(),
        nombre: nombre,
        completada: false
    };

    tareas.push(tarea);

    localStorage.setItem("tareas", JSON.stringify(tareas));

    mostrarTareas();

    formulario.reset();
}

// Evento del formulario
formulario.addEventListener("submit", crearTarea);

// Mostrar las tareas al abrir la página
mostrarTareas();
