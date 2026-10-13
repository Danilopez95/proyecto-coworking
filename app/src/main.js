
import "./style.css";

const formulario = document.getElementById("formularioTarea");
const nombreTarea = document.getElementById("nombreTarea");
const listaTareas = document.getElementById("listaTareas");
const fechaTarea = document.getElementById("fechaTarea");

// Recuperamos las tareas guardadas o creamos un array vacío
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

// Mostrar las tareas

function mostrarTareas() {
    listaTareas.innerHTML = "";

    tareas.forEach(function(tarea) {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarea.completada;

        const texto = document.createElement("span");
        
        texto.textContent = tarea.nombre;

        const fecha = document.createElement("small");

        if (tarea.fecha) {
            fecha.textContent = "Fecha límite: " + tarea.fecha;
        }


        if (tarea.completada) {
            texto.style.textDecoration = "line-through";
        }

        checkbox.addEventListener("change", function() {
            tarea.completada = checkbox.checked;

            localStorage.setItem("tareas", JSON.stringify(tareas));

            mostrarTareas();
        });

        
        const informacion = document.createElement("div");
        informacion.classList.add("informacion-tarea");

        informacion.appendChild(texto);
        informacion.appendChild(fecha);

        li.appendChild(checkbox);
        li.appendChild(informacion);
        listaTareas.appendChild(li);

    });
}


// Crear una nueva tarea
function crearTarea(evento) {
    evento.preventDefault();

    const nombre = nombreTarea.value.trim();
    const fecha = fechaTarea.value;

    if (nombre === "") {
        return;
    }

    
    const tarea = {
        id: Date.now(),
        nombre: nombre,
        fecha: fecha,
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
