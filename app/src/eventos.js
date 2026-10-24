
// ELEMENTOS DEL HTML
const abrirFormulario = document.getElementById("abrirFormulario");
const fondoFormulario = document.getElementById("fondoFormulario");
const cancelarFormulario = document.getElementById("cancelarFormulario");
const formularioEvento = document.getElementById("formularioEvento");
const listaEventos = document.getElementById("listaEventos");
const buscarEventos = document.getElementById("buscarEventos");

// EVENTOS GUARDADOS
let eventos = JSON.parse(localStorage.getItem("eventos")) || [];

// FECHA ACTUAL
function fechaHoy() {
    let hoy = new Date();

    let anio = hoy.getFullYear();
    let mes = String(hoy.getMonth() + 1).padStart(2, "0");
    let dia = String(hoy.getDate()).padStart(2, "0");

    return anio + "-" + mes + "-" + dia;
}

// ABRIR FORMULARIO
abrirFormulario.addEventListener("click", function () {

    formularioEvento.reset();

    document.getElementById("fechaEvento").min = fechaHoy();

    fondoFormulario.classList.remove("oculto");
});

// CANCELAR FORMULARIO
cancelarFormulario.addEventListener("click", function () {

    fondoFormulario.classList.add("oculto");
    formularioEvento.reset();

});

// CREAR EVENTO
formularioEvento.addEventListener("submit", function (e) {

    e.preventDefault();

    // RECOGER DATOS
    let nombre = document.getElementById("nombreEvento").value.trim();
    let fecha = document.getElementById("fechaEvento").value;
    let hora = document.getElementById("horaEvento").value;
    let descripcion = document.getElementById("descripcionEvento").value.trim();

    // VALIDAR CAMPOS
    if (nombre === "" || fecha === "" || hora === "") {
        alert("Completa los campos obligatorios");
        return;
    }

    // VALIDAR FECHA
    if (fecha < fechaHoy()) {
        alert("La fecha no puede ser anterior a hoy");
        return;
    }

    // CREAR OBJETO
    let evento = {
        nombre: nombre,
        fecha: fecha,
        hora: hora,
        descripcion: descripcion
    };

    // GUARDAR EVENTO
    eventos.push(evento);

    localStorage.setItem("eventos", JSON.stringify(eventos));

    // ACTUALIZAR LISTA
    mostrarEventos();

    // CERRAR FORMULARIO
    formularioEvento.reset();
    fondoFormulario.classList.add("oculto");

});

// BUSCAR EVENTOS
buscarEventos.addEventListener("input", function () {
    mostrarEventos();
});

// MOSTRAR EVENTOS
function mostrarEventos() {

    listaEventos.innerHTML = "";

    // ORDENAR POR FECHA Y HORA
    eventos.sort(function (a, b) {
        return (a.fecha + a.hora).localeCompare(b.fecha + b.hora);
    });

    // RECORRER EVENTOS
    for (let i = 0; i < eventos.length; i++) {

        let evento = eventos[i];

        // FILTRAR POR NOMBRE
        if (!evento.nombre.toLowerCase().includes(buscarEventos.value.toLowerCase().trim())) {
            continue;
        }

        // CREAR ELEMENTO
        let li = document.createElement("li");

        let informacion = document.createElement("div");
        informacion.classList.add("informacion-evento");

        // NOMBRE
        let nombre = document.createElement("span");
        nombre.classList.add("nombre-evento");
        nombre.textContent = evento.nombre;

        // FECHA Y HORA
        let fecha = document.createElement("span");
        fecha.classList.add("fecha-tarea");
        fecha.textContent = evento.fecha + " · " + evento.hora;

        // DESCRIPCION
        let descripcion = document.createElement("p");
        descripcion.classList.add("descripcion-evento");
        descripcion.textContent = evento.descripcion;

        informacion.appendChild(nombre);
        informacion.appendChild(descripcion);

        // BOTON ELIMINAR
        let eliminar = document.createElement("button");
        eliminar.classList.add("boton-eliminar");
        eliminar.textContent = "Eliminar";

        eliminar.addEventListener("click", function () {

            if (confirm("¿Quieres eliminar este evento?")) {

                eventos.splice(i, 1);

                localStorage.setItem("eventos", JSON.stringify(eventos));

                mostrarEventos();
            }

        });

        // AÑADIR A LA LISTA
        li.appendChild(informacion);
        li.appendChild(fecha);
        li.appendChild(eliminar);

        listaEventos.appendChild(li);
    }
}

// MOSTRAR EVENTOS AL CARGAR
mostrarEventos();
