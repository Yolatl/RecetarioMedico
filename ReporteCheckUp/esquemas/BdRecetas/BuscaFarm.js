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
  alert("Error: " +evento.target.errorCode);
}
function comenzar(evento){
  bd=evento.target.result;
  mostrar();
}
function crearbd(evento){
  let basededatos=evento.target.result
  let almacen=basededatos.createObjectStore("farmMedic",{keyPath:"nombreC"});
  almacen.createIndex("BuscarNombre", "nombreC", {multiEntry: false});
  almacen.createIndex("BuscarClave","clave",{ unique: false});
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
function buscarobjetos() {
  let nombreBuscado = document.getElementById("NomCom2").value;
  const request=indexedDB.open('basedeFarms',1);
  request.onsuccess=function(event)
  {
    const db=event.target.result;
    const tx =db.transaction("farmMedic",'readonly');
    const store=tx.objectStore('farmMedic');
    const index=store.index("BuscarNombre");
    const query=index.get(nombreBuscado);
    query.onsuccess=function(){
    const resultado=query.result;
    alert("Hola 71 " +resultado )
      if (resultado){
        alert("Medicamento encontrado: "+resultado);
      }else{
        alert("No se encontró el medicamento clave:  "+ clave);
      }
    };
    query.onerror=function(){
      alert("error en la busqueda del medicamento")
    };
  };
  query.error=function(){
    alert("Error al abrir la base de datos")
  }
  alert("Hola  85")
 const cursor = index.openCursor();
  cajadatos.innerHTML = ""; // Limpiar resultados
  cursor.onsuccess = function () {
    const cur = cursor.result;
    if (cur) {
      if (cur.value.nombreC.toLowerCase().includes(clave)) {
        cajadatos.innerHTML += `
        <div>
          <strong>ID:</strong>${cur.value.id}<br>
          <strong>Nombre:</strong>${cur.value.nombreC}<br>
          <strong>Fórmula:</strong>${cur.value.formula}<br>
          <strong>Indicación:</strong>${cur.value.Indicacion}<br>
          <strong>Tiempo de uso:</strong>${cur.value.tiempoU}<br>
          <strong>Control:</strong>${cur.value.control}<br>
          <strong>Utilidad:</strong>${cur.value.Paque}
        </div><hr>`;
      }
      cur.continue();
    } else if (cajadatos.innerHTML === "") {
      cajadatos.innerHTML = `<div>No se encontró el medicamento: ${nombreBuscado}</div>`;
    }
  };
}

window.addEventListener("load",iniciar)