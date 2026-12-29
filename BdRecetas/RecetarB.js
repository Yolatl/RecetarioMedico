var cajadatos, bd;

function iniciar() {
  cajadatos = document.getElementById("cajaDedatos");
  let boton = document.getElementById("grabar");
  let solicitud = indexedDB.open("basedeFarms",3);
  solicitud.addEventListener("error", mostrarerror);
  solicitud.addEventListener("success", comenzar);
  solicitud.addEventListener("upgradeneeded", crearbd);
  Transmitir()
}
function mostrarerror(evento) {
  alert("Error: " + evento.code + " " + evento.message);
}
function comenzar(evento) {
  bd = evento.target.result;
  mostrar();
}
function crearbd(evento) {
  let basedeFarms = evento.target.result;
  let almacen = basedeFarms.createObjectStore("farmMedic", { keyPath: "id" });
  almacen.createIndex("BuscarNombre", "nombreC", { unique: false });
}

function mostrar() {
  cajadatos.innerHTML = "";
  let transaccion = bd.transaction(["farmMedic"]);
  let almacen = transaccion.objectStore("farmMedic");
  let puntero = almacen.openCursor();
  puntero.addEventListener("success", mostrarlista);
}
function mostrarlista(evento) {
  let puntero = evento.target.result;

  if (puntero) {
    cajadatos.innerHTML +=
      "<div>" +
      puntero.value.nombre +
      " " +
      puntero.value.presentacion +
      "(" +
      puntero.value.formula +
      " ), " +
      puntero.value.indicacion +
      ", " +
      puntero.value.tiempoU +
      " "
       +"</div><br>";
    puntero.continue();
  }
}
function Transmitir(){
 const cajaOrigen = document.getElementById("cajaDedatos");
  const areaReceta = document.getElementById("areaDeReceta");

  if (!cajaOrigen || !areaReceta) {
    alert("Error: Revisa que en tu HTML existan id='cajaDedatos' e id='areaDeReceta'");
    return;
  }

  // 2. Función que hace arrastrables a todos los recuadros blancos dentro de cajaDedatos
  const activarArrastre = () => {
    // Selecciona todos los elementos hijos directos (div, p, li, article, etc.)
    const tarjetas = cajaOrigen.children;
    for (let tarjeta of tarjetas) {
      tarjeta.setAttribute("draggable", "true");
      tarjeta.style.cursor = "grab"; // Muestra la manita al pasar el ratón
    }
  };

  // Ejecuta al inicio y observa si se agregan medicamentos dinámicamente
  activarArrastre();
  const observador = new MutationObserver(activarArrastre);
  observador.observe(cajaOrigen, { childList: true });

  // 3. Inicio del arrastre
  cajaOrigen.addEventListener("dragstart", (evento) => {
    // Busca el hijo directo de cajaDedatos que se está arrastrando
    const tarjeta = evento.target.closest("#cajaDedatos > *");
    if (!tarjeta) return;

    const textoMedicamento = tarjeta.textContent.trim();
    evento.dataTransfer.setData("text/plain", textoMedicamento);
    tarjeta.style.opacity = "0.5"; // Efecto visual al arrastrar
  });

  cajaOrigen.addEventListener("dragend", (evento) => {
    const tarjeta = evento.target.closest("#cajaDedatos > *");
    if (tarjeta) tarjeta.style.opacity = "1";
  });

  // 4. Permitir soltar sobre el textarea derecho
  areaReceta.addEventListener("dragover", (evento) => {
    evento.preventDefault();
  });

  // 5. Pegar el texto al soltar
  areaReceta.addEventListener("drop", (evento) => {
    evento.preventDefault();
    const medicamento = evento.dataTransfer.getData("text/plain");
    if (!medicamento) return;

    const contenidoActual = areaReceta.value.trim();
    areaReceta.value = contenidoActual === "" 
      ? medicamento 
      : contenidoActual + "\n\n" + medicamento;
  });
};

function enviaRec(){
  let TextoR=document.getElementById("areaDeReceta").value;
  sessionStorage.setItem("Receta",TextoR)
 window.location.href="../Recetarios/RecetarioBD.html";
  alert(TextoR)
  window.open(
    "../Recetarios/RecetarioBD.html",
    "self",
    "width=1300,height=700")    
}
window.addEventListener("load", iniciar);
