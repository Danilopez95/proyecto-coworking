
class Gasto {
    constructor(id, nombre, cantidad, fecha) {
        this.id = id;
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.fecha = fecha;
    }
}

class GestorGastos {
    constructor() {
        this.gastos = JSON.parse(localStorage.getItem("gastos")) || [];
    }

    agregarGasto(gasto) {
        this.gastos.push(gasto);
        this.guardarGastos();
    }

    guardarGastos() {
        localStorage.setItem("gastos", JSON.stringify(this.gastos));
    }
}

const gestorGastos = new GestorGastos();

const formularioGasto = document.getElementById("formularioGasto");
const fondoFormulario = document.getElementById("fondoFormulario");

// ABRIR FORMULARIO
document.getElementById("abrirFormulario").addEventListener("click", function() {
    fondoFormulario.classList.remove("oculto");
});

// CERRAR FORMULARIO
document.getElementById("cancelarFormulario").addEventListener("click", function() {
    fondoFormulario.classList.add("oculto");
    formularioGasto.reset();
});

// REGISTRAR GASTO
formularioGasto.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombreGasto").value.trim();
    const cantidad = Number(document.getElementById("cantidadGasto").value);
    const fecha = document.getElementById("fechaGasto").value;

    if (nombre === "" || cantidad <= 0 ||
        !Number.isFinite(cantidad) || fecha === "") {
        alert("Completa todos los campos correctamente.");
        return;
    }

    const nuevoGasto = new Gasto(
        Date.now(),
        nombre,
        cantidad,
        fecha
    );

    gestorGastos.agregarGasto(nuevoGasto);

    mostrarGastos();

    formularioGasto.reset();
    fondoFormulario.classList.add("oculto");
});

// MOSTRAR GASTOS
function mostrarGastos() {
    const lista = document.getElementById("listaGastos");
    const totalGastos = document.getElementById("totalGastos");

    lista.innerHTML = "";

    let total = 0;

    gestorGastos.gastos.forEach(function(gasto) {

        const li = document.createElement("li");
        li.classList.add("tarjeta-gasto");

        const informacion = document.createElement("div");
        informacion.classList.add("informacion-gasto");

        const nombre = document.createElement("h3");
        nombre.textContent = gasto.nombre;

        const fecha = document.createElement("p");
        fecha.textContent = gasto.fecha;

        const cantidad = document.createElement("span");
        cantidad.classList.add("cantidad-gasto");
        cantidad.textContent = Number(gasto.cantidad).toFixed(2) + " €";

        informacion.appendChild(nombre);
        informacion.appendChild(fecha);

        li.appendChild(informacion);
        li.appendChild(cantidad);

        lista.appendChild(li);

        total += Number(gasto.cantidad);
    });

    totalGastos.textContent = total.toFixed(2);
}

// MOSTRAR GASTOS AL CARGAR
mostrarGastos();
