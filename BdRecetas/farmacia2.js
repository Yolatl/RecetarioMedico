var cajadatos,
  bd,
  n = 1;
  let nombreC
  let Farmaco

function iniciar() {
  cajadatos = document.getElementById("cajadatos");
  let boton = document.getElementById("grabar");
  boton.addEventListener("click", agregarobjeto);
  let solicitud = indexedDB.open("basedeFarms",3);
  solicitud.addEventListener("error", mostrarerror);
  solicitud.addEventListener("success", comenzar);
  solicitud.addEventListener("upgradeneeded", crearbd);
  document.getElementById("grabar").style.visibility = "visible";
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
  almacen.createIndex("BuscarNombre", "nombreC", { unique: false });
  almacen.createIndex("BuscarClave", "clave", { unique: false });
  almacen.createIndex("BuscaGenerico","formula",{unique:false});
  almacen.createIndex("BuscaUso","Paque",{unique:false});
}
function agregarobjeto() {
  nombreC = document.getElementById("texto").value;
  while (nombreC == "") {
    nombreC = prompt("Agregue el nombre comercial del producto, porfavor");
    document.getElementById("texto").innerHTML = nombreC;
  }
  let nombreG = document.getElementById("formula").value;
  while (nombreG == "") {
    nombreG = prompt(
      "Agregue el nombre genérico o la fórmulal del producto " + nombreC,
    );
    document.getElementById("formula").innerHTML = nombreG;
  }
  let unidadP = document.getElementById("txtgramage").value;
  while (unidadP == "") {
    unidadP = prompt("Agregue el gramage de" + nombreG);
    document.getElementById("gramage").innerHTML = unidadP;
  }
  let presenta = document.getElementById("txtpresentacion").value;
  while (presenta == "") {
    presenta = prompt("Agregue la presentación de " + nombreC);
    document.getElementById("presentacion").innerHTML = presenta;
  }
  let fdeUso = document.getElementById("txtposologia").value;
  while (fdeUso == "") {
    fdeUso = prompt("Agregue la forma como se va a usar " + nombreC);
    document.getElementById("polologia").innerHTML = fdeUso;
  }
  let tiempoDeU = document.getElementById("txttdeUso").value;
  while (tiempoDeU == "") {
    tiempodeU = prompt("Agregue el tiempo que se administrara " + nombreC);
    document.getElementById("tdeUso").innerHTML = tiempoDeU;
  }
  let venta = document.querySelector("input[name='control']:checked").value;
  while (venta == "") {
    alert("No señalo la forma de venta " + nombreC + " favor de señalarla");
    venta = prompt(
      "Agregue la forma de venta(De venta libre o De venta controlada) " +
        nombreC,
    );
    if (venta != "De venta libre" || venta != "De venta controlada") {
      alert(
        "Solo se acepta los letreros de -De venta libre- o -De venta controlada-",
      );
      venta = "";
    }
  }
  if (venta=="unchecked"){
    venta="Controlado"
  }
  let mecA = document.getElementById("mecAc").value;
  while (mecA == "") {
    mecA = prompt(
      "Favor de señalar el mecánismo de acción o grupo farmacológico de " +
        nombreC,
    );
  }
  let utilidad = document.getElementById("util").value;
  while (utilidad == "") {
    utilidad = prompt("Favor de señalar la utilidad del producto " + nombreC);
    document.getElementById("util").innerHTML = utilidad;
  }
  let Riesgos = document.getElementById("riesgos").value;
  let transaccion = bd.transaction(["farmMedic"], "readwrite");
  let almacen = transaccion.objectStore("farmMedic");
  let presenta2 = unidadP + ", " + presenta;
  clave = nombreC + unidadP.substr(0, 2) + presenta.substr(0, 1);
  transaccion = addEventListener("complete", mostrar);
  Farmaco= nombreC+", "+ nombreG+", " +mecA
  let solicitud = almacen.add({
    id: clave,
    nombre: nombreC,
    presentacion: presenta2,
    formula: nombreG,
    indicacion: fdeUso,
    tiempoU: tiempoDeU,
    control: venta,
    Mecanismo: mecA,
    Paque: utilidad,
    Peligros: Riesgos,
  });
  document.getElementById("texto").value = "";
  document.getElementById("formula").value = "";
  document.getElementById("txtgramage").value = "";
  document.getElementById("txtpresentacion").value = "";
  document.getElementById("txtposologia").value = "";
  document.getElementById("txttdeUso").value = "";
  document.getElementsByName("control").value = "";
  document.getElementById("mecAc").value = "";
  document.getElementById("util").value = "";
  document.getElementById("SiC").value = "unchecked";
  document.getElementById("riesgos").value = "";
  n = 1;
  alert( nombreC +" fue introducido a la base de datos, se puede ver ordenado alfabéticamente")
  mostrar();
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
      ".- " +
      puntero.value.id +
      " - " +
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
      " -" +
      puntero.value.Mecanismo +
      " - " +
      puntero.value.Paque +
      ", riesgos: " +
      puntero.value.Peligros +
      "</div>";
    cajadatos.innerHTML +=
      ' <input type="button" onclick="removerobjeto(\'' +
      puntero.value.id +
      '\')" value="Remover"></div>';
    puntero.continue();
  }
  document.getElementById("lblUltMed").innerHTML=Farmaco;
}
function removerobjeto(clave) {
  if (confirm("Está seguro")) {
    let transaccion = bd.transaction(["farmMedic"], "readwrite");
    let almacen = transaccion.objectStore("farmMedic");
    transaccion.addEventListener("complete", mostrar);
    let solicitud = almacen.delete(clave);
  }
}
window.addEventListener("load", iniciar);
