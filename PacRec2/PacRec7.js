let cajadatos, bd;
let nombre1, nombre2, fechaAc, prescribeR, fNacim, diagn, Telefono, Sx1,claveID;
let hoy = new Date();
let dia = hoy.getDate();
let mes = hoy.getMonth() + 1;
let año = hoy.getFullYear();
let hora = hoy.getHours();
let minuto = hoy.getMinutes();
let añoDif="";
let ind1 = "no",
  ind2 = "no",
  ind3 = "no",
  ind4 = "no",
  ind5 = "no",
  ind6 = "no",
  ind7 = "no",
  ind8 = "no";
let indica = 0;
localStorage.setItem("ingresos",indica);
fechaAc =
  dia + "/" + mes + "/" + año + " a las " + hora + "." + minuto + " horas";
let Tratamiento = "";
let TratamientoM = "";
Encontrado=false;
function Comprueba() {
  document.getElementById("Termina").style.visibility = "hidden";
  nombre1 = document.getElementById("texto").value;
  nombre2 = document.getElementById("texto2").value;
  fNacim = document.getElementById("fechNac").value;
  Telefono = document.getElementById("Localiza").value;
  diagn = document.getElementById("Dx1").value;
  if(document.getElementById("rdMasc").checked){
    Sexo="Masculino"
  }else if(document.getElementById("rdFem").checked){
    Sexo="Femenino"
  }
  fechaAc = new Date();
  añoAc = parseInt(fechaAc.getFullYear());
  mesAc = parseInt(fechaAc.getMonth());
  diaAc = parseInt(fechaAc.getDate());
  añoNac = parseInt(fNacim.substr(0, 4));
  mesNac = parseInt(fNacim.substr(5, 2));
  diaNac = parseInt(fNacim.substr(8, 2));
  localStorage.setItem("aNacim",añoNac);
  localStorage.setItem("mNacim",mesNac);
  localStorage.setItem("dNacim",diaNac);
  diasDif = 0;
  mesDif = 0;
  añoDif = 0;
  if (diaAc > diaNac) {
    diasDif = diaAc - diaNac;
  } else {
    diaAc = diaAc + 30;
    diasDif = diaAc - diaNac;
    mesNac = mesNac + 1;
    if (mesNac > 12) {
      añoNac = añoNac + 1;
      mesNac = 1;
    }
  }
  if (mesAc > mesNac) {
    mesDif = mesAc - mesNac;
  } else {
    mesAc = mesAc + 12;
    mesDif = mesAc - mesNac;
    if (mesDif > 12) {
      añoNac = añoNac + 1;
    }
  }
  añoDif = añoAc - añoNac;
  localStorage.setItem("Edad", añoDif);
  if (añoDif > 120 || añoNac > añoAc) {
    mensaje = prompt(
      "La edad de " + añoDif + " años, no es posible, reinicie la fecha",
    );
    document.getElementByID("texto").style.visibility="visible";
    document.getElementByID("texto2").style.visibility="visible"
    document.getElementById("continua").style.visibility = "visible";
    document.getElementById("OtroTrat").style.visibility = "hidden";
    window.focus();
  }
  if (isNaN(Telefono)) {
    mensaje = prompt(
      "¡El teléfono debería ser un número, no se aceptan otros caracteres!",
    );
    document.getElementById("continua").style.visibility = "visible";
    document.getElementById("OtroTrat").style.visibility = "hidden";
    window.focus();
  }
  if (
    document.getElementById("texto").value == "" ||
    document.getElementById("texto2").value == "" ||
    document.getElementById("fechNac").value == "" ||
    document.getElementById("Dx1").value == "" ||
    document.getElementById("Localiza").value == ""
  ) {
    alert("¡No están los datos completos.. vuelva a iniciar y agreguelos...TODOS!");
    document.getElementByID("texto").style.visibility="visible";
    document.getElementByID("texto2").style.visibility="visible"
    document.getElementById("continua").style.visibility = "visible";
    document.getElementById("OtroTrat").style.visibility = "hidden";
    window.focus();
  } else {
    Sigue();
  }
  if (
    !isNaN(document.getElementById("texto").value) ||
    !isNaN(document.getElementById("texto2").value)
  ) {
    alert("El nombre y apellidos no deben contener números");
    document.getElementById("continua").style.visibility = "visible";
    document.getElementById("OtroTrat").style.visibility = "hidden";
    window.focus;
  }
}
function iniciar() {
  cajadatos = document.getElementById("cajadatos");
  let boton = document.getElementById("grabar");
  let solicitud = indexedDB.open("basedeDePersonas");
  solicitud.addEventListener("error", mostrarerror);
  solicitud.addEventListener("success", comenzar);
  solicitud.addEventListener("upgradeneeded", crearbd);
}
function mostrarerror(evento) {
  alert("Error: "+ evento.target.error.name+"-" + evento.code + " " + evento.message);
}
function comenzar(evento) {
  bd = evento.target.result;
  mostrar();
}
function crearbd(evento) {
  let baseDePersonas = evento.target.result;
  let almacen = baseDePersonas.createObjectStore("personaE",{keyPath:"id"});
  almacen.createIndex("BuscarApellido", "apellidos", { unique: false });
  almacen.createIndex("BuscaPersona", "claveP", { unique: false });
}
function Sigue() {
  nombre1 = document.getElementById("texto").value;
  let buscar=document.querySelector('input[name="texto2"]');
  let nombre2=buscar.value;
  fNacim = document.getElementById("fechNac").value;
  Telefono = document.getElementById("Localiza").value;
  diagn = document.getElementById("Dx1").value;
  localStorage.setItem("Nombre", nombre1);
  localStorage.setItem("Apellidos", nombre2);
  localStorage.setItem("Diagnosticos", diagn);
  localStorage.setItem("Nacimiento", fNacim);
  localStorage.setItem("Telefonos", Telefono);
  localStorage.setItem("SexoPac",Sexo)
  document.getElementById("cajaformulario").style.marginLeft = "0px";
  document.getElementById("decisiones").style.visibility = "visible";
  document.getElementById("continua").style.visibility = "hidden";
  document.getElementById("txtNotas").style.display = "none";
  document.getElementById("formulario").style.marginLeft = "0px";
  document.getElementById("formulario").style.width="50%";
  document.getElementById("decisiones").style.width = "45%";
  document.getElementById("btnIndica8").style.visibility = "visible";
  document.getElementById("btnIndica3").style.visibility = "visible";
  document.getElementById("btnIndica4").style.visibility = "visible";
  document.getElementById("btnIndica5").style.visibility = "visible";
  document.getElementById("btnIndica6").style.visibility = "visible";
  document.getElementById("btnIndica7").style.visibility = "visible";
}
function agregarobjeto() {
  let Tratamiento="";
  claveID = nombre2.substr(0, 2) + mes + dia + año;
  claveP = nombre2.substr(0, 2) + nombre1.substr(0, 1) + fNacim;
  let transa = bd.transaction(["personaE"], "readwrite");
  let almacen = transa.objectStore("personaE");
  transa = addEventListener("complete", mostrar);
  Tratamiento = localStorage.getItem("Indicacion");
  if(Tratamiento ==""||Tratamiento==null){
    Tratamiento="Indicaciones no especificadas"
  }
  fecAc=fechaAc.toString();
  fecAc=fecAc.substring(0,21);
  diagn = localStorage.getItem("Diagnosticos");
  let DatosP = {
    id: claveID,
    nombre: nombre1,
    apellidos: nombre2,
    fechaDeNac: fNacim,
    Localiza: Telefono,
    Diagnosticos: diagn,
    Sexo:Sexo,
    fechaUltima: fecAc,
    Identificacion: claveP,
    Indicaciones: Tratamiento,
  };
  Introduce = almacen.add({
    id: claveID,
    nombre: nombre1,
    apellidos: nombre2,
    fechaDeNac: fNacim,
    Sexo:Sexo,
    Localiza: Telefono,
    Diagnosticos: diagn,
    fecha1: fecAc,
    Identificacion: claveP,
    Indicaciones: Tratamiento,
  });
  alert(DatosP)
  let Termina = confirm("¿Desea terminar el programa");
  if (Termina) {
    localStorage.clear();
    window.close();
  } else {
    document.getElementById("texto").value = "";
    document.getElementById("texto2").value = "";
    document.getElementById("fechNac").value = "";
    document.getElementById("Localiza").value = "";
    document.getElementById("Dx1").value = "";
    document.getElementById("btnIndica1").style.visibility = "hidden";
    document.getElementById("btnIndica2").style.visibility="hidden"
    document.getElementById("btnIndica3").style.visibility = "visible";
    document.getElementById("btnIndica4").style.visibility= "visible";
    document.getElementById("btnIndica5").style.visibility = "visible";
    document.getElementById("btnIndica6").style.visibility = "visible";
    document.getElementById("btnIndica7").style.visibility= "hidden";
    document.getElementById("btnRespaldo").style.display="visible";
  }
}

function mostrar(clave) {
  cajadatos.innerHTML = "";
  let transaccion = bd.transaction(["personaE"]);
  let almacen = transaccion.objectStore("personaE");
  let puntero = almacen.openCursor();
  puntero.addEventListener("success", mostrarlista);
}

function mostrarlista(evento) {
  let puntero = evento.target.result;
  if (puntero) {
    cajadatos.innerHTML +=
      "<div>" +
      puntero.value.id +
      " - " +
      puntero.value.nombre +
      " - " +
      puntero.value.apellidos +
      " Fecha de nacimiento: " +
      puntero.value.fechaDeNac +
      " - " +
      puntero.value.Sexo+
      " Tel: "+
      puntero.value.Localiza +
      " - " +
      puntero.value.Diagnosticos +
      " Ultima valoracion: " +
      puntero.value.fecha1 +
      " Indicaciones: " +
      puntero.value.Indicaciones +
      " clave Id " +
      puntero.value.Identificacion;
    ("</div>");
    cajadatos.innerHTML +=
      '<input type="button" onclick="removerobjeto(\'' +
      puntero.value.id +
      '\')" value="Remover"></div>';
    puntero.continue();
  }
}

function removerobjeto(clave) {
  if (confirm("Está seguro")) {
    let transaccion = bd.transaction(["personaE"], "readwrite");
    let almacen = transaccion.objectStore("personaE");
    transaccion.addEventListener("complete", mostrar);
    let solicitud = almacen.delete(clave);
  }
}

function buscarobjeto() {
  cajadatos.innerHTML = "";
  let buscar=document.querySelector('input[name="texto2"]');
  let apellidoEncontrado = buscar.value;
  var transaccion = bd.transaction(["personaE"], "readonly");
  var almacen = transaccion.objectStore("personaE");
  var indice = almacen.index("BuscarApellido");
  var rango = IDBKeyRange.only(apellidoEncontrado);
  var puntero = indice.openCursor(rango);
  puntero.addEventListener("success", mostrararch); 
}

function mostrararch(evento){
  var puntero=evento.target.result;
  if(puntero){
    document.getElementById("txtNotas").innerHTML+=puntero.value.nombre+" "+puntero.value.apellidos +"  con I.Dx. de "+puntero.value.Diagnosticos + ", con indicaciones de: "+puntero.value.Indicaciones+", con teléfono: "+ puntero.value.Localiza+ ", con fecha de nacimiento: "+ puntero.value.fechaDeNac+ ", vista en consulta: "+ puntero.value.fecha1;
    nombre1=puntero.value.nombre;
    nombre2=puntero.value.apellidos;
    diagn=puntero.value.Diagnosticos;
    Telefono=puntero.value.Localiza;
    fNacim=puntero.value.fechaDeNac;
    Sx1=puntero.value.Sexo;
    puntero.continue();  
    Encontrado=true
  }else{
    if(Encontrado=false){
      document.getElementById("txtNotas").innerHTML="No encontrado, continue agregandolo"
    }
  }
  Guardaobjeto()
}
function  Guardaobjeto(){
  document.getElementById("lblfechNac").style.visibility="visible";
  document.getElementById("lblLocaliza").style.visibility="visible";
  document.getElementById("lblDx1").style.visibility="visible";
  document.getElementById("lblContinua").style.visibility="visible";
   document.getElementById("lblSex").style.visibility="visible";
  let buscar = document.getElementById("texto2").value;
  let transaccion = bd.transaction(["personaE"]);
  let almacen = transaccion.objectStore("personaE");
  let indice = almacen.index("BuscarApellido");
  let rango = IDBKeyRange.only(buscar);
  let puntero = indice.openCursor(rango);
  puntero.addEventListener("success", GD);
}

function GD(evento){
  let puntero = evento.target.result;
  if (puntero) {
    if(Sx1=="Femenino"){
      SX2=document.getElementById("rdFem");
      SX2.checked=true;
    }
    if(Sx1=="Masculino"){
      alert(Sx1)
      SX2=document.getElementById("rdMasc");
      SX2.checked=true;
    }
    document.getElementById("fechNac").value=
    fNacim=puntero.value.fechaDeNac;
    document.getElementById("Localiza").value=
    Telefono=Telefono;
    document.getElementById("Dx1").value=
    diagn=puntero.value.Diagnosticos 
  }else {
    document.getElementById("txtNotas").innerHTML="Completar la información solicitada"
  }
}
function meteMed() {
  ind1 = "si";
  indica++;
  localStorage.setItem("ingresos",indica);
  document.getElementById("btnIndica1").style.backgroundColor="#785381";
  document.getElementById("btnIndica2").style.backgroundColor="#e785382";
  window.open("../indRecetariios.html", "self", "width=1300,height=700");
}
function meteMed2() {
  ind2 = "si";
  indica++;
  localStorage.setItem("ingresos",indica);
  document.getElementById("btnIndica1").style.display = "none";
  document.getElementById("btnIndica2").style.display = "none";
  document.getElementById("btnRespaldo").style.backgroundColor="#e78538";
  window.open(
    "../Recetarios/Recetario6B.html",
    "self",
    "width=1300,height=700",
  );
}

function meteMed3() {
  ind3 = "si";
  indica++;
  localStorage.setItem("ingresos",indica);
  document.getElementById("btnIndica2").style.backgroundColor="#e785384";
  document.getElementById("btnRespaldo").style.backgroundColor="#b35757";
  window.open("../BdRecetas/RecetarB.html", "self", "width=1300,height=700");
}
function meteCalc() {
  ind4 = "si";
  indica++;
  localStorage.setItem("ingresos",indica);
  document.getElementById("btnIndica3").style.backgroundColor="#b35757";
  localStorage.setItem("SexoPac",Sexo);
  localStorage.setItem("Edad",añoDif);
  window.open(
    "../ReporteCheckUp/edoNut3.html",
    "self",
    "width=1300,height=700",
  );
}meteMedmeteMed2ind
function meteDieta() {
  ind5 = "si";
  indica++;
  localStorage.setItem("ingresos",indica);
  document.getElementById("btnIndica4").style.backgroundColor="#e785385";
  document.getElementById("btnRespaldo").style.backgroundColor="#b35755";
  window.open("../indDietas.html", "self", "width=1300,height=700");
}

function meteEjF() {
  ind6 = "si";
  indica++;
  localStorage.setItem("ingresos",indica);
  document.getElementById("btnIndica5").style.backgroundColor="#e785386";
  document.getElementById("btnRespaldo").style.backgroundColor="#b35757";
  window.open("../indEjercicios.html", "self", "width=1300,height=700");
}
function meteHosp() {
  ind7 = "si";
  indica++;
  localStorage.setItem("ingresos",indica);
  document.getElementById("btnIndica6").style.bacgroundColor="#e785387";
  document.getElementById("btnRespaldo").style.backgroundColor="#b35759";
  window.open("../indHojaHospital.html", "self", "width=1300,height=700");
}

function meteComp() {
  ind8 = "si";
  indica++;
  localStorage.setItem("ingresos",indica);
  document.getElementById("btnIndica7").style.backgroundColor="#e785388";
  document.getElementById("btnRespaldo").style.backgroundColor="#b85050";
  window.open("../indRecomendacion.html", "self", "width=1300,height=700");
}
window.addEventListener("load", iniciar);
