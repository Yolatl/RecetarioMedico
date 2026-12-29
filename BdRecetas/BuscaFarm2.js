let cajadatos,
  bd,
  buscador,
  n = 1;
function iniciar() {
  cajadatos = document.getElementById("cajadatos");
  solicitud = indexedDB.open("basedeFarms", 3);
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
  let transaccion=evento.target.transaction;
  let almacen;
  if(!basededatos.objectStoreNames.contains("farmMedic")) {
    almacen = basededatos.createObjectStore("farmMedic", { keyPath: "id" });
  } else {
    almacen = transaccion.objectStore("farmMedic");
  }if (!almacen.indexNames.contains("BuscarNombre")) {
    almacen.createIndex("BuscarNombre", "nombre", { multiEntry: false });
  }
  if (!almacen.indexNames.contains("BuscarClave")) {
    almacen.createIndex("BuscarClave", "clave", { unique: false });
  }
  if (!almacen.indexNames.contains("BuscaGenerico")) {
    almacen.createIndex("BuscaGenerico", "formula", { unique: false });
  }
  if (!almacen.indexNames.contains("BuscaUso")) {
    almacen.createIndex("BuscaUso", "Paque", { unique: false });
  }
}
function mostrar() {
  cajadatos.innerHTML = "";
  let transaccion = bd.transaction(["farmMedic"]);
  let almacen = transaccion.objectStore("farmMedic");
  let puntero = almacen.openCursor();
  puntero.addEventListener("success", mostrarlista);
}
function ordGen(){
  document.getElementById("titulo").innerHTML="Lista de medicamentos conocidos, ordenados alfabéticamente, por fórmula";
  cajadatos.innerHTML="";
  let transaccion=bd.transaction(["farmMedic"]);
  let almacen=transaccion.objectStore("farmMedic");
  let indice=almacen.index("BuscaGenerico");
  let puntero=indice.openCursor();
  puntero.addEventListener("success",mostrarlista3);
}
function ordUtil(){
  document.getElementById("titulo").innerHTML="Lista de medicamentos conocidos, ordenados alfabéticamente, por su utilización";
  cajadatos.innerHTML="";
  let transaccion=bd.transaction(["farmMedic"]);
  let almacen=transaccion.objectStore("farmMedic");
  let indice=almacen.index("BuscaUso");
  let puntero=indice.openCursor();
  puntero.addEventListener("success",mostrarlista2)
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
      " - T. recomendado: " +
      puntero.value.tiempoU +
      " -  " +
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
function mostrarlista2(evento) {
  let puntero = evento.target.result;
  if (puntero) {
    cajadatos.innerHTML +=
      "<div>" +
      n++ +
      puntero.value.Paque +
      ", riesgos: " +
      ".-" +
      "Nombre C: " +
      puntero.value.nombre +
      " - presentación: " +
      puntero.value.presentacion +
      " - " +
      puntero.value.formula +
      " - " +
      puntero.value.indicacion +
      " - T. recomendado: " +
      puntero.value.tiempoU +
      " -  " +
      puntero.value.control +
      " - Mecanismo de acc: " +
     " -Efectos indeseables: "+
      puntero.value.Paque +
      ", riesgos: " +
      puntero.value.Peligros +
      "</div><br>";
    puntero.continue();
  }
}
function mostrarlista3(evento) {
  let puntero = evento.target.result;
  if (puntero) {
    cajadatos.innerHTML +=
      "<div>" +
      n++ +
      puntero.value.formula +
      ".-" +
      "Nombre C: " +
      puntero.value.nombre +
      " - presentación: " +
      puntero.value.presentacion +
      " - " +
      puntero.value.indicacion +
      " - T. recomendado: " +
      puntero.value.tiempoU +
      " -  " +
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
