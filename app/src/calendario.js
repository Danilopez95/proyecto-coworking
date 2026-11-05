
const mesActual = document.getElementById("mesActual");
const diasCalendario = document.getElementById("diasCalendario");

let fechaActual = new Date();

// MOSTRAR CALENDARIO
function mostrarCalendario() {

    diasCalendario.innerHTML = "";

    const año = fechaActual.getFullYear();
    const mes = fechaActual.getMonth();

    // OBTENER TAREAS Y EVENTOS
    const tareas = JSON.parse(localStorage.getItem("tareas")) || [];
    const eventos = JSON.parse(localStorage.getItem("eventos")) || [];

    // MOSTRAR NOMBRE DEL MES
    const nombreMes = fechaActual.toLocaleDateString("es-ES", {
        month: "long",
        year: "numeric"
    });

    mesActual.textContent = nombreMes;

    // PRIMER DIA DEL MES
    const primerDia = new Date(año, mes, 1);

    // NUMERO DE DIAS DEL MES
    const diasMes = new Date(año, mes + 1, 0).getDate();

    // AJUSTAR PARA EMPEZAR EN LUNES
    const diaSemana = (primerDia.getDay() + 6) % 7;

    // ESPACIOS VACIOS ANTES DEL DIA 1
    for (let i = 0; i < diaSemana; i++) {

        const vacio = document.createElement("div");
        vacio.classList.add("dia", "vacio");

        diasCalendario.appendChild(vacio);
    }

    // CREAR LOS DIAS DEL MES
    for (let dia = 1; dia <= diasMes; dia++) {

        const casilla = document.createElement("div");
        casilla.classList.add("dia");

        const numero = document.createElement("span");
        numero.classList.add("numero-dia");
        numero.textContent = dia;

        casilla.appendChild(numero);

        // CREAR FECHA EN FORMATO YYYY-MM-DD
        const fechaDia = año + "-" +
            String(mes + 1).padStart(2, "0") + "-" +
            String(dia).padStart(2, "0");

        // MARCAR EL DIA ACTUAL
        const hoy = new Date();

        if (dia === hoy.getDate() &&
            mes === hoy.getMonth() &&
            año === hoy.getFullYear()) {

            casilla.classList.add("hoy");
        }

        // MOSTRAR TAREAS
        tareas.forEach(function (tarea) {

            if (tarea.fecha === fechaDia) {

                const elemento = document.createElement("div");
                elemento.classList.add("elemento-calendario", "tarea-calendario");

                elemento.textContent = tarea.nombre;

                casilla.appendChild(elemento);
            }
        });

        // MOSTRAR EVENTOS
        eventos.forEach(function (evento) {

            if (evento.fecha === fechaDia) {

                const elemento = document.createElement("div");
                elemento.classList.add("elemento-calendario", "evento-calendario");

                elemento.textContent = evento.nombre;

                casilla.appendChild(elemento);
            }
        });

        diasCalendario.appendChild(casilla);
    }
}

// MES ANTERIOR
document.getElementById("mesAnterior").addEventListener("click", function () {

    fechaActual.setDate(1);
    fechaActual.setMonth(fechaActual.getMonth() - 1);

    mostrarCalendario();
});

// MES SIGUIENTE
document.getElementById("mesSiguiente").addEventListener("click", function () {

    fechaActual.setDate(1);
    fechaActual.setMonth(fechaActual.getMonth() + 1);

    mostrarCalendario();
});

// MOSTRAR AL CARGAR
mostrarCalendario();
