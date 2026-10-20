
/* TAREAS GUARDADAS */
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function guardarTareas() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

/* FORMULARIO DE NUEVA TAREA */
const formulario = document.getElementById("formularioTarea");
const fondo = document.getElementById("fondoFormulario");
const abrir = document.getElementById("abrirFormulario");
const cancelar = document.getElementById("cancelarFormulario");

if (formulario && fondo && abrir) {
    abrir.addEventListener("click", function() {
        fondo.classList.remove("oculto");
    });

    cancelar.addEventListener("click", function() {
        fondo.classList.add("oculto");
        formulario.reset();
    });

    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault();
        const nombre = document.getElementById("nombreTarea").value.trim();
        const fecha = document.getElementById("fechaTarea").value;
        const notas = document.getElementById("notasTarea").value;
        const prioridad = document.getElementById("prioridadTarea").value;

        if (nombre === "") {
            alert("Escribe el nombre de la tarea");
            return;
        }

        const nuevaTarea = {
            id: Date.now(), nombre: nombre, fecha: fecha,
            notas: notas, prioridad: prioridad, completada: false
        };

        tareas.push(nuevaTarea);
        guardarTareas();
        formulario.reset();
        fondo.classList.add("oculto");
        mostrarTareas();
    });
}

/* LISTADO, BUSQUEDA Y FILTROS */
const lista = document.getElementById("listaTareas");
const buscador = document.getElementById("buscarTareas");
const filtros = document.querySelectorAll(".filtro");
let filtroActual = "todas";

function mostrarTareas() {
    if (!lista) return;
    lista.innerHTML = "";
    const busqueda = buscador ? buscador.value.toLowerCase() : "";

    tareas.forEach(function(tarea) {
        if (filtroActual === "pendientes" && tarea.completada) return;
        if (filtroActual === "completadas" && !tarea.completada) return;
        if (!tarea.nombre.toLowerCase().includes(busqueda)) return;

        const li = document.createElement("li");
        li.className = "elemento-tarea";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarea.completada;
        checkbox.addEventListener("change", function() {
            tarea.completada = checkbox.checked;
            guardarTareas();
            mostrarTareas();
        });

        const nombre = document.createElement("span");
        nombre.className = "nombre-tarea";
        nombre.textContent = tarea.nombre;
        if (tarea.completada) nombre.classList.add("completada");

        const prioridad = document.createElement("span");
        prioridad.className = "prioridad " + (tarea.prioridad || "Media").toLowerCase();
        prioridad.textContent = tarea.prioridad || "Media";

        const fecha = document.createElement("span");
        fecha.className = "fecha-tarea";
        if (tarea.fecha) {
            const partes = tarea.fecha.split("-");
            fecha.textContent = partes[2] + "/" + partes[1] + "/" + partes[0];
        }

        li.appendChild(checkbox);
        li.appendChild(nombre);
        li.appendChild(prioridad);
        li.appendChild(fecha);
        lista.appendChild(li);
    });
}

if (lista && buscador) {
    filtros.forEach(function(boton) {
        boton.addEventListener("click", function() {
            filtroActual = boton.dataset.filtro;
            filtros.forEach(function(b) { b.classList.remove("activo"); });
            boton.classList.add("activo");
            mostrarTareas();
        });
    });
    buscador.addEventListener("input", mostrarTareas);
    mostrarTareas();
}
