let cajadatos,bd, buscador;
function iniciar(){
  cajadatos=document.getElementById("cajadatos");
  let boton=document.getElementById("buscar");
  boton.addEventListener("click",buscarobjetos);
  let solicitud=indexedDB.open("basedeFarms",1);
  solicitud.addEventListener("error",mostrarerror);
  solicitud.addEventListener("success",comenzar);
  solicitud.addEventListener("upgradeneeded",crearbd);
}
function mostrarerror(evento){
  alert("Error: " +evento.code+" "+evento.message);
}
function comenzar(evento){
  bd=evento.target.result;
  mostrar();
}
function crearbd(evento){
  let basededatos=evento.target.result
  let almacen=basededatos.createObjectStore("farmMedic",{keyPath:"id"});
  almacen.createIndex("BuscarNombre", "nombre");
  almacen.createIndex("BuscarClave","clave",{unique: false});
}
function buscarobjetos(){
  cajadatos.innerHTML="";
  let buscar=document.getElementById("NomCom2").value;
  let transaccion=bd.transaction("farmMedic");
  let almacen=transaccion.objectStore("farmMedic");
  let indice=almacen.index("BuscarNombre");
  let rango=IDBKeyRange.only(buscar);
  let puntero=indice.openCursor(rango);
  puntero.addEventListener("success", mostrarlista)
}
function mostrar(evento) {
  cajadatos.innerHTML = "";
  let transaccion = bd.transaction(["farmMedic"]);
  let almacen = transaccion.objectStore("farmMedic");
  let puntero = almacen.get(nombreC);
  puntero.addEventListener("success", mostrarlista);
}
function mostrarlista(evento) {
  let puntero = evento.target.result;
  if (puntero) {
    alert("Hola")
    cajadatos.innerHTML +=
      "<div>" +"Nombre C: "+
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
      " - Mecanismo de acc: "+ 
      puntero.value.Mecanismo +
      " - Utilidad: "+
      puntero.value.Paque +
      ", riesgos: "+
      puntero.value.Peligros +
      "</div><br>";
    puntero.continue();
  }
}

window.addEventListener("load",iniciar)