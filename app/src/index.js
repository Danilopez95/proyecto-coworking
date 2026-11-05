
// OBTENER DATOS DEL LOCALSTORAGE
const tareas = JSON.parse(localStorage.getItem("tareas")) || [];
const eventos = JSON.parse(localStorage.getItem("eventos")) || [];
const gastos = JSON.parse(localStorage.getItem("gastos")) || [];

// FECHA ACTUAL
const hoy = new Date();
const fechaHoy = hoy.getFullYear() + "-" +
    String(hoy.getMonth() + 1).padStart(2, "0") + "-" +
    String(hoy.getDate()).padStart(2, "0");

// MOSTRAR RESUMEN GENERAL
function mostrarResumen() {

    // TAREAS PENDIENTES Y COMPLETADAS
    const pendientes = tareas.filter(function (tarea) {
        return !tarea.completada;
    });

    const completadas = tareas.filter(function (tarea) {
        return tarea.completada;
    });

    document.getElementById("tareasPendientes").textContent = pendientes.length;
    document.getElementById("tareasCompletadas").textContent = completadas.length;

    // PROXIMOS EVENTOS
    const eventosFuturos = eventos.filter(function (evento) {
        return evento.fecha >= fechaHoy;
    });

    document.getElementById("proximosEventos").textContent = eventosFuturos.length;

    // GASTOS TOTALES
    let totalGastos = 0;

    gastos.forEach(function (gasto) {
        totalGastos += Number(gasto.cantidad ?? gasto.importe ?? gasto.monto ?? 0);
    });

    document.getElementById("gastosTotales").textContent =
        totalGastos.toLocaleString("es-ES", {
            style: "currency",
            currency: "EUR"
        });

    // PROGRESO DE TAREAS
    let porcentaje = 0;

    if (tareas.length > 0) {
        porcentaje = Math.round((completadas.length / tareas.length) * 100);
    }

    document.getElementById("porcentajeProgreso").textContent = porcentaje + "%";
    document.getElementById("progresoTareas").style.width = porcentaje + "%";

    document.getElementById("textoProgreso").textContent =
        completadas.length + " de " + tareas.length + " tareas completadas";
}

// MOSTRAR PROXIMAS TAREAS
function mostrarProximasTareas() {

    const lista = document.getElementById("listaProximasTareas");
    lista.innerHTML = "";

    const proximas = tareas.filter(function (tarea) {
        return !tarea.completada && tarea.fecha >= fechaHoy;
    });

    proximas.sort(function (a, b) {
        return a.fecha.localeCompare(b.fecha);
    });

    const primerasTareas = proximas.slice(0, 5);

    if (primerasTareas.length === 0) {
        const mensaje = document.createElement("li");
        mensaje.textContent = "No tienes tareas próximas.";
        lista.appendChild(mensaje);
    }

    primerasTareas.forEach(function (tarea) {

        const elemento = document.createElement("li");

        const nombre = document.createElement("span");
        nombre.textContent = tarea.nombre;

        const fecha = document.createElement("small");
        fecha.textContent = tarea.fecha;

        elemento.appendChild(nombre);
        elemento.appendChild(fecha);

        lista.appendChild(elemento);
    });
}

// MOSTRAR PROXIMOS EVENTOS
function mostrarProximosEventos() {

    const lista = document.getElementById("listaProximosEventos");
    lista.innerHTML = "";

    const proximos = eventos.filter(function (evento) {
        return evento.fecha >= fechaHoy;
    });

    proximos.sort(function (a, b) {
        return a.fecha.localeCompare(b.fecha);
    });

    const primerosEventos = proximos.slice(0, 5);

    if (primerosEventos.length === 0) {
        const mensaje = document.createElement("li");
        mensaje.textContent = "No tienes eventos próximos.";
        lista.appendChild(mensaje);
    }

    primerosEventos.forEach(function (evento) {

        const elemento = document.createElement("li");

        const nombre = document.createElement("span");
        nombre.textContent = evento.nombre;

        const fecha = document.createElement("small");
        fecha.textContent = evento.fecha;

        elemento.appendChild(nombre);
        elemento.appendChild(fecha);

        lista.appendChild(elemento);
    });
}

// EJECUTAR FUNCIONES
mostrarResumen();
mostrarProximasTareas();
mostrarProximosEventos();
