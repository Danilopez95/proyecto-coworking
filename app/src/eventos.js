
// ELEMENTOS DEL HTML
const abrirFormulario = document.getElementById("abrirFormulario");
const fondoFormulario = document.getElementById("fondoFormulario");
const cancelarFormulario = document.getElementById("cancelarFormulario");
const formularioEvento = document.getElementById("formularioEvento");
const listaEventos = document.getElementById("listaEventos");
const buscarEventos = document.getElementById("buscarEventos");
const guardarEvento = document.getElementById("guardarEvento");
const tituloFormulario = document.getElementById("tituloFormulario");

// EVENTOS GUARDADOS
let eventos = JSON.parse(localStorage.getItem("eventos")) || [];

// EVENTO QUE ESTAMOS EDITANDO
let eventoEditando = null;

// FECHA ACTUAL
function fechaHoy() {

    let hoy = new Date();

    let anio = hoy.getFullYear();
    let mes = String(hoy.getMonth() + 1).padStart(2, "0");
    let dia = String(hoy.getDate()).padStart(2, "0");

    return anio + "-" + mes + "-" + dia;
}

// ABRIR FORMULARIO PARA CREAR
abrirFormulario.addEventListener("click", function () {

    eventoEditando = null;

    formularioEvento.reset();

    guardarEvento.textContent = "Crear";
    tituloFormulario.textContent = "Nuevo evento";

    document.getElementById("fechaEvento").min = fechaHoy();

    fondoFormulario.classList.remove("oculto");
});

// CANCELAR FORMULARIO
cancelarFormulario.addEventListener("click", function () {

    eventoEditando = null;

    formularioEvento.reset();

    guardarEvento.textContent = "Crear";
    tituloFormulario.textContent = "Nuevo evento";

    fondoFormulario.classList.add("oculto");
});

// CREAR O EDITAR EVENTO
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

    // VALIDAR FECHA AL CREAR
    if (eventoEditando === null && fecha < fechaHoy()) {
        alert("La fecha no puede ser anterior a hoy");
        return;
    }

    if (eventoEditando === null) {

        // CREAR EVENTO
        let evento = {
            nombre: nombre,
            fecha: fecha,
            hora: hora,
            descripcion: descripcion
        };

        eventos.push(evento);

    } else {

        // EDITAR EVENTO
        eventoEditando.nombre = nombre;
        eventoEditando.fecha = fecha;
        eventoEditando.hora = hora;
        eventoEditando.descripcion = descripcion;

        eventoEditando = null;
    }

    // GUARDAR EN LOCALSTORAGE
    localStorage.setItem("eventos", JSON.stringify(eventos));

    // ACTUALIZAR LISTA
    mostrarEventos();

    // LIMPIAR Y CERRAR
    formularioEvento.reset();
    guardarEvento.textContent = "Crear";
    tituloFormulario.textContent = "Nuevo evento";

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

        // BUSCAR POR NOMBRE
        if (!evento.nombre.toLowerCase().includes(buscarEventos.value.toLowerCase().trim())) {
            continue;
        }

        // CREAR ELEMENTOS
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

        // BOTON EDITAR
        let editar = document.createElement("button");
        editar.classList.add("boton-editar");
        editar.textContent = "Editar";

        editar.addEventListener("click", function () {

            eventoEditando = evento;

            // RELLENAR FORMULARIO
            document.getElementById("nombreEvento").value = evento.nombre;
            document.getElementById("fechaEvento").value = evento.fecha;
            document.getElementById("horaEvento").value = evento.hora;
            document.getElementById("descripcionEvento").value = evento.descripcion;

            // CAMBIAR FORMULARIO
            guardarEvento.textContent = "Guardar cambios";
            tituloFormulario.textContent = "Editar evento";

            // PERMITIR EDITAR EVENTOS ANTIGUOS
            document.getElementById("fechaEvento").min = "";

            fondoFormulario.classList.remove("oculto");
        });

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

        // AÑADIR ELEMENTOS
        li.appendChild(informacion);
        li.appendChild(fecha);
        li.appendChild(editar);
        li.appendChild(eliminar);

        listaEventos.appendChild(li);
    }
}

// MOSTRAR EVENTOS AL CARGAR
mostrarEventos();
