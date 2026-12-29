var cajadatos, bd;

function iniciar() {
  cajadatos = document.getElementById("cajadatos");
  let boton = document.getElementById("grabar");

  let solicitud = indexedDB.open("basedeFarms");
  solicitud.addEventListener("error", mostrarerror);
  solicitud.addEventListener("success", comenzar);
  solicitud.addEventListener("upgradeneeded", crearbd);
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
      " - " +
      puntero.value.presentacion +
      " - " +
      puntero.value.formula +
      " - " +
      puntero.value.indicacion +
      " - " +
      puntero.value.tiempoU +
      " - " +
      puntero.value.control +
      "     </div><br>";
    puntero.continue();
  }
}
function EnviaReceta() {
  let Farmacos = document.getElementById("txtTexto").value;
  localStorage.setItem("Medicinas", Farmacos);
  window.open(
    "../Recetarios/RecetarioS2.html",
    "self",
    "width=1300,height=700",
  );
}
window.addEventListener("load", iniciar);
