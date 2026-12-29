let cajadatos,
  bd,
  buscador,
  n = 1;
function iniciar() {
  cajadatos = document.getElementById("cajadatos");
  let solicitud = indexedDB.open("basedeFarms", 1);
  solicitud.addEventListener("error", mostrarerror);
  solicitud.addEventListener("success", comenzar);
  solicitud.addEventListener("upgradeneeded", crearbd);
}
function mostrarerror(evento) {
  alert("Error: " + evento.target.errorCode);
}
function comenzar(evento) {
  bd = evento.target.result;
  mostrar();
}
function crearbd(evento) {
  let basededatos = evento.target.result;
  let almacen = basededatos.createObjectStore("farmMedic", { keyPath: "id" });
  almacen.createIndex("BuscarNombre", "nombre", { multiEntry: false });
  almacen.createIndex("BuscarClave", "clave", { unique: false });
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
      n++ +
      ".-" +
      "Nombre C: " +
      puntero.value.nombre +
      " - presentación: " +
      puntero.value.presentacion +
      " - " +
      puntero.value.formula +
      " - " +
      puntero.value.indicacion +
      " - " +
      puntero.value.tiempoU +
      " - T. recomendado:  " +
      puntero.value.control +
      " - Mecanismo de acc: " +
      puntero.value.Mecanismo +
      " - Utilidad: " +
      puntero.value.Paque +
      ", riesgos: " +
      puntero.value.Peligros +
      "</div><br>";
    puntero.continue();
  }
}

function cuentaRegs() {
  const transaction = db.transaction(["farmMedic"], "readonly");
  const objectStore = transaction.objectStore("farmMedic");
  const countRequest = objectStore.count();
  countRequest.onsuccess = function () {
    console.log("Número de elementos:", countRequest.result);
    alert("Numero " + countRequest);
  };
}
window.addEventListener("load", iniciar);
