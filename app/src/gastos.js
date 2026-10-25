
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
let idGastoEditar = null;

const formularioGasto = document.getElementById("formularioGasto");
const fondoFormulario = document.getElementById("fondoFormulario");

// ABRIR FORMULARIO
document.getElementById("abrirFormulario").addEventListener("click", function() {
    document.getElementById("tituloFormulario").textContent = "Nuevo gasto";
    document.getElementById("guardarGasto").textContent = "Crear";
    idGastoEditar = null;
    fondoFormulario.classList.remove("oculto");
    
});

// CERRAR FORMULARIO
document.getElementById("cancelarFormulario").addEventListener("click", function() {
    fondoFormulario.classList.add("oculto");
    formularioGasto.reset();
});

// CREAR O EDITAR GASTO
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

    if (idGastoEditar === null) {

        // CREAR GASTO
        const nuevoGasto = new Gasto(
            Date.now(),
            nombre,
            cantidad,
            fecha
        );

        gestorGastos.agregarGasto(nuevoGasto);

    } else {

        // EDITAR GASTO
        const gasto = gestorGastos.gastos.find(function(g) {
            return g.id === idGastoEditar;
        });

        if (gasto) {
            gasto.nombre = nombre;
            gasto.cantidad = cantidad;
            gasto.fecha = fecha;

            gestorGastos.guardarGastos();
        }
    }

    mostrarGastos();

    formularioGasto.reset();
    fondoFormulario.classList.add("oculto");
    idGastoEditar = null;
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

        // BOTON EDITAR
        const botonEditar = document.createElement("button");
        botonEditar.textContent = "Editar";
        botonEditar.classList.add("boton-editar");

        botonEditar.addEventListener("click", function() {
            editarGasto(gasto.id);
        });

        li.appendChild(botonEditar);

        // BOTON ELIMINAR
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("boton-eliminar");

        botonEliminar.addEventListener("click", function() {
            eliminarGasto(gasto.id);
        });

        li.appendChild(botonEliminar);

        lista.appendChild(li);

        total += Number(gasto.cantidad);
    });

    totalGastos.textContent = total.toFixed(2);
    
}

    function editarGasto(id) {

        const gasto = gestorGastos.gastos.find(function(g) {
            return g.id === id;
        });

        if (gasto) {
            idGastoEditar = id;

            document.getElementById("tituloFormulario").textContent = "Editar gasto";
            document.getElementById("guardarGasto").textContent = "Guardar cambios";

            document.getElementById("nombreGasto").value = gasto.nombre;
            document.getElementById("cantidadGasto").value = gasto.cantidad;
            document.getElementById("fechaGasto").value = gasto.fecha;

            fondoFormulario.classList.remove("oculto");
        }
    }

    // ELIMINAR GASTO
    function eliminarGasto(id) {

        const confirmar = confirm("¿Seguro que quieres eliminar este gasto?");

        if (confirmar) {

            gestorGastos.gastos = gestorGastos.gastos.filter(function(gasto) {
                return gasto.id !== id;
            });

            gestorGastos.guardarGastos();

            mostrarGastos();
        }
    }

// MOSTRAR GASTOS AL CARGAR
mostrarGastos();
