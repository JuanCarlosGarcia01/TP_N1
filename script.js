const consejos = [
  { texto: "Farmear de manera constante durante la fase de líneas.", categoria: "laning" },
  { texto: "Mirar el minimapa cada pocos segundos.", categoria: "visión" },
  { texto: "Controlar objetivos como dragones, torres y barón.", categoria: "objetivos" },
  { texto: "Evitar pelear sin visión o sin información del rival.", categoria: "visión" },
  { texto: "Usar guardianes de visión en los momentos clave.", categoria: "visión" },
  { texto: "Comunicarse con el equipo antes de iniciar peleas.", categoria: "equipo" },
  { texto: "Controlar las emociones para no jugar tilteado.", categoria: "mentalidad" },
  { texto: "Conocer las builds básicas del campeón que usás.", categoria: "campeón" },
  { texto: "Priorizar objetivos grupales por sobre las kills individuales.", categoria: "objetivos" },
  { texto: "Hacer reset a tiempo para no perder oleadas.", categoria: "laning" }
];

let inputBuscador;
let listaConsejosDOM;
let contadorResultados;

document.addEventListener("DOMContentLoaded", inicializarApp);

function inicializarApp() {
  crearBuscadorConsejos();
  renderizarConsejos(consejos);
}
function crearBuscadorConsejos() {
  const seccionConsejos = document.getElementById("consejos");

  const contenedor = document.createElement("article");
  contenedor.id = "buscador-consejos";

  const titulo = document.createElement("h3");
  titulo.textContent = "Buscador de consejos";
  contenedor.appendChild(titulo);

  const descripcion = document.createElement("p");
  descripcion.textContent = "Escribí una palabra clave (por ejemplo: visión, equipo, campeón) para filtrar los consejos.";
  contenedor.appendChild(descripcion);

  inputBuscador = document.createElement("input");
  inputBuscador.type = "text";
  inputBuscador.id = "input-buscador-consejos";
  inputBuscador.placeholder = "Buscar consejo...";
  contenedor.appendChild(inputBuscador);

  contadorResultados = document.createElement("p");
  contadorResultados.id = "contador-resultados";
  contenedor.appendChild(contadorResultados);

  listaConsejosDOM = document.createElement("ul");
  listaConsejosDOM.id = "lista-consejos-dinamica";
  contenedor.appendChild(listaConsejosDOM);

  seccionConsejos.appendChild(contenedor);

  inputBuscador.addEventListener("input", filtrarConsejos);
}

function filtrarConsejos() {
  const termino = inputBuscador.value.trim().toLowerCase();

  const resultado = consejos.filter(function (consejo) {
    return (
      consejo.texto.toLowerCase().includes(termino) ||
      consejo.categoria.toLowerCase().includes(termino)
    );
  });

  renderizarConsejos(resultado);
}

function renderizarConsejos(lista) {

  listaConsejosDOM.innerHTML = "";

  if (lista.length === 0) {
    contadorResultados.textContent = "No se encontraron consejos para esa búsqueda.";
    return;
  }

  contadorResultados.textContent = `Mostrando ${lista.length} consejo(s):`;

  lista.forEach(function (consejo) {
    const item = document.createElement("li");
    item.textContent = `${consejo.texto} (categoría: ${consejo.categoria})`;
    listaConsejosDOM.appendChild(item);
  });
}
function crearToggleHerramientas() {
  const seccionHerramientas = document.getElementById("herramientas");

  btnToggleHerramientas = document.createElement("button");
  btnToggleHerramientas.id = "btn-toggle-herramientas";
  btnToggleHerramientas.type = "button";
  btnToggleHerramientas.textContent = "Ver recomendación extra";

  infoExtraHerramientas = document.createElement("p");
  infoExtraHerramientas.id = "info-extra-herramientas";
  infoExtraHerramientas.textContent = "Tip extra: combiná OP.GG y Porofessor antes de cada partida para conocer el historial reciente de tus rivales.";
  infoExtraHerramientas.classList.add("oculto");

  seccionHerramientas.appendChild(btnToggleHerramientas);
  seccionHerramientas.appendChild(infoExtraHerramientas);

  btnToggleHerramientas.addEventListener("click", alternarInfoExtra);
}
function alternarInfoExtra() {
  infoExtraHerramientas.classList.toggle("oculto");

  if (infoExtraHerramientas.classList.contains("oculto")) {
    btnToggleHerramientas.textContent = "Ver recomendación extra";
  } else {
    btnToggleHerramientas.textContent = "Ocultar recomendación extra";
  }
}
function resaltarTarjeta(evento) {
  evento.currentTarget.classList.add("tarjeta-resaltada");
}

function quitarResaltado(evento) {
  evento.currentTarget.classList.remove("tarjeta-resaltada");
}
function crearMensajeFormulario() {
  mensajeFormulario = document.createElement("p");
  mensajeFormulario.id = "mensaje-formulario";
  formularioContacto.appendChild(mensajeFormulario);
}
function validarFormulario(evento) {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  try {
    if (nombre === "" || email === "" || mensaje === "") {
      throw new Error("Todos los campos son obligatorios. Completá el formulario antes de enviarlo.");
    }

    const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patronEmail.test(email)) {
      throw new Error("El correo electrónico ingresado no es válido.");
    }
    
    mostrarMensaje(mensajeFormulario, `¡Gracias ${nombre}! Tu mensaje fue enviado correctamente.`, "exito");
    formularioContacto.reset();
  } catch (error) {
    mostrarMensaje(mensajeFormulario, error.message, "error");
  }
}

function mostrarMensaje(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.classList.remove("mensaje-exito", "mensaje-error");
  elemento.classList.add(tipo === "exito" ? "mensaje-exito" : "mensaje-error");
}
