const NOMBMED = "Dr. Miguel Angel Valadez Mendoza";
const CED = "Cédula profesional 0225729  &emsp;&emsp; A.E.S.S.A. 37558";
const ESP = "Médicina interna y Cuidados intensivos";
const COLEGIO =
  "Universidad Nacional Autonóma de México y la especialidad en C.M. Hospital 20 de Noviembre";
const DOMICILIO =
  "Hacienda de Mimiahuapan Ote 58, Colonia Floresta Coyoacan, alcaldía Tlalpan. C.P: 14310 Cd.México";
const TELEFONOS =
  "55-5451-3395  55-9489-4236 &emsp;email miguelangelvaladez46@gmail.com";
fechaAc = new Date();
fecha2 = new Date();
let fecha1 = fecha2;
let fecha3="";
fecha2 = fecha2.toString();
fecha2 = fecha2.substring(0, 24);
fecha1 = fecha2.substring(8, 24);
let disem = fecha2.substring(0, 3);
let maño = fecha2.substring(4, 7);
let Mot="";
let SigV="";
let presionA="";
let pulso=0;
let Temp=0;
let Kig=0;
let est=0;
let sexoP="";
let variedad="";
let antecedente="";
let antecedentes;
let familiar;
let familia;
let numInc=0;
let cuando;
let profesion ;
let valorTipo=0;
let dxIMC="";
let antFam = "Antecedentes familiares de";
let resumenFam = "";
feNac="";
let prescripcionC="";
nomPac = localStorage.getItem("Nombre") + " "+ localStorage.getItem("Apellidos")
let Diagnostico = localStorage.getItem("Dx1");
let fNacim=localStorage.getItem("Nacimiento")
let edadPac=localStorage.getItem("Edad");
let TDieta=document.getElementById("Describe").value
let TDoc="0";
let indicaciones="";
let TratP="";

function iniciar(valor) {
  valorTipo=valor
  if(valor==0){
    poneEscUn();
    PoneCab();
    meteEsc2();
    Repite();
  }
  if(valor==1){
    poneEscUn();
    PoneNom();
    PoneFech()
    PoneCab();
    poneDatosPac()
  }
  if(valor==2){
    PoneNom();
    poneEscUn();
    PoneFech()
    PoneAsunto();
    PoneCab();
    poneDatosPac()
  }
  if(valor==3){
    PoneNom();
    poneEscUn();
    PoneFech()
    PoneDx();
    PoneCab();
    poneDatosPac()
  }
  if (valor==4){
    PoneNom();
    poneEscUn();
    PoneFech();
    PoneCab();
    poneDatosPac()
    meteEsc2();
    Repite();
    poneDatosPac2();
  }
  
  if(valor==5){
    PoneNom();
    poneEscUn();
    PoneFech();
    PoneCab();
    meteEsc2();
    Repite();
    PoneMed1();
  }
  if(valor==6){
    PoneNom();
    poneEscUn();
    PoneFech();
    PoneCab();
    poneDatosPac();
    meteEsc2();
    Repite();
    poneDatosPac2()
    poneSignosV();
    PoneDx();
    poneAños();
    poneSexPac();
    PoneMed2();
    PoneMas();
  }
  if(valor==7){
    PoneNom();
    PoneFech();
    poneSexPac();
    PoneCab2();
    PoneTel();
  }
  if(valor==9){
    ponenom();
    PoneFech();
    poneDatosPac();
  }
  if(valor==10){
    PoneNom();
    poneEscUn();
    PoneFech();
    PoneCab();
    poneDatosPac3();
  }
  
  if(valor==5){
    PoneNom();
    poneEscUn();
    poneimgECG()
    PoneFech();
    PoneCab();
    meteEsc2();
    Repite();
    PoneMed1();
  }
  if(valor=11){
    PoneNom();
    poneEscUn();
    poneimgECG()
    PoneFech();
    PoneCab();
    meteEsc2();
    Repite();
    PoneMed1();
  }
}
function PoneNom(){
  nomPac=localStorage.getItem("Nombre")+" "+localStorage.getItem("Apellidos")
while (nomPac == "") {
    nomPac = prompt("¿Cual es el nombre del paciente? ");
    if (nomPac == null) {
      nomPac = "";
    }
    if (nomPac.match(/\d/)) {
      alert("No debe contener números, ¡solo texto!");
      nomPac = "";
    }
  }
}
function PoneAsunto(){
  Mot=prompt("Escriba el asunto motivo de la presente: ")
  document.getElementById("asto").innerHTML="Asunto: " +Mot;
}
function poneEscUn(){
  let elemento = document.getElementById("canvas");
  let canvas = elemento.getContext("2d");
  let imagen = document.createElement("img");
  imagen.src = "../Imagenes/EscudoUNAM.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 0, 110, 100);
  });
}
function PoneFech(){
  let casInt = "";
  let mAct;
  let dAct;
  let fecha2 = new Date();
  let fechaAc = document.getElementById("fecha");
  let fecha1 = fecha2;
  fecha2 = fecha2.toString();
  fecha2 = fecha2.substring(0, 24);
  fecha1 = fecha2.substring(8, 24);
  let disem = fecha2.substring(0, 3);
  let maño = fecha2.substring(4, 7);
  if (disem == "Mon") {
    disem = "Lunes";
  }
  if (disem == "Tue") {
     
    disem = "Martes";
  }
  if (disem == "Wed") {
    disem = "Miercoles";
  }
  if (disem == "Thu") {
    disem = "Jueves";
  }
  if (disem == "Fri") {
    disem = "Viernes";
  }
  if (disem == "Sat") {
    disem = "Sabado";
  }
  if (disem == "Sun") {
    disem = "Domingo";
  }
  if (maño == "Jan") {
    maño = "Enero";
  }
  if (maño == "Feb") {
    maño = "Febrero";
  }
  if (maño == "Mar") {
    maño = "Marzo";
  }
  if (maño == "Apr") {
    maño = "Abril";
  }
  if (maño == "May") {
    maño = "Mayo";
  }
  if (maño == "Jun") {
    maño = "Junio";
  }
  if (maño == "Jul") {
    maño = "Julio";
  }
  if (maño == "Aug") {
    maño = "Agosto";
  }
  if (maño == "Sep") {
    maño = "Septiembre";
  }
  if (maño == "Oct") {
    maño = "Octubre";
  }
  if (maño == "nov") {
    maño = "Noviembre";
  }
  if (maño == "Dec") {
    maño = "Diciembre";
  }
  fecha1 = disem + "-" + maño + "/" + fecha1;
  fecha2 = "Fecha de prescripción: " + fecha1;
  fecha3=fecha1;
  tamFA = 1000 - fecha2.length * 8;
  var hoy = new Date();
  aAct = hoy.getFullYear();
  mAct = hoy.getMonth();
  dAct = hoy.getDate();
}
function PoneDx(){
  Diagnostico=localStorage.getItem("Diagnosticos")
  if(Diagnostico==""||Diagnostico==null){
    Diagnostico=prompt("¿Cual es la presunción diagnóstica actual ?");
    document.getElementById("pDx").innerHTML="Dx: "+Diagnostico;
  }
}
function PoneCab(){
  casInt = document.getElementById("nomMed");
  casInt.style.textAlign = "center";
  casInt.innerHTML = NOMBMED;
  casInt = document.getElementById("datosMed");
  casInt.style.textAlign = "center";
  casInt.innerHTML = CED;
  casInt = document.getElementById("especialidad");
  casInt.style.textAlign = "center";
  casInt.innerHTML = ESP;
  casInt = document.getElementById("escuela");
  casInt.style.textAlign = "center";
  casInt.innerHTML = COLEGIO;
  casInt = document.getElementById("domicilio1");
  casInt.style.textAlign = "center";
  casInt.innerHTML = DOMICILIO + "<br>Teléfonos " + TELEFONOS; 
 }
 function poneDatosPac(){
  N1 =localStorage.getItem("Nombre")
  nomp=localStorage.getItem("Nombre") + " "+ localStorage.getItem("Apellidos");
  document.getElementById("nomp").innerHTML = "Nombre: " + nomPac;
  document.getElementById("fecha").innerHTML = "Fecha: " + fecha3;

 }
function meteEsc2() {
  let elemento = document.getElementById("canvasB");
  let canvas = elemento.getContext("2d");
  let imagen = document.createElement("img");
  imagen.src = "../Imagenes/EscudoUNAM.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 0, 110, 100);
  });
}
function Repite() {
  let casInt = "";
  casInt = document.getElementById("nomMed2");
  casInt.style.textAlign = "center";
  casInt.innerHTML = NOMBMED;
  casInt = document.getElementById("datosMed2");
  casInt.style.textAlign = "center";
  casInt.innerHTML = CED;
  casInt = document.getElementById("especialidad2");
  casInt.style.textAlign = "center";
  casInt.innerHTML = ESP;
  casInt = document.getElementById("escuela2");
  casInt.style.textAlign = "center";
  casInt.innerHTML = COLEGIO;
  casInt = document.getElementById("domicilio12");
  casInt.style.textAlign = "center";
  casInt.innerHTML = DOMICILIO + "<br>" + " teléfonos: " + TELEFONOS;
}
function poneDatosPac2(){
  casInt=document.getElementById("fecha2");
  casInt.innerHTML=fecha3
  casInt=document.getElementById("nomp2")
  casInt.innerHTML= "Nombre: " + nomPac;
}
function poneDatosPac3(){
  document.getElementById("nomp").innerHTML = "Nombre: " + nomPac + " de " + localStorage.getItem("Edad") + " años y del sexo "+ localStorage.getItem("SexoPac");
  document.getElementById("fecha").innerHTML = "Fecha: " + fecha3;
 }
function PoneMed1(){
  var prescripcion1 = "";
  var prescripcion2 = "";
  var prescripcion3 = "";
  var prescripcion4 = "";
  var medicamentoscomp = "";
  var salir = "no";
  prescripcione="";
  var continuar = "si";
  var advierte =
    "Dado que no indicó ningún medicamento, se presentará una opción de salida,... ¡podría llenarse el recuadro manualmente!";
  var renglon = 1;
  while (salir == "no" && renglon <= 8) {
    if (renglon == 1) {
      var medicamento1 = prompt(
        "¿Cual es el nombre comercial del medicamento " + renglon
      );
    } else {
      var medicamento1 = prompt(
        "¿Cual es el nombre comercial del medicamento " +
          renglon +
          "?, actualmente se han señalado " +
          medicamentoscomp
      );
    }
    if (medicamento1 == "" || medicamento1 == null) {
      var pregunta = confirm(
        "¿Seguro que no desea prescribir ningún medicamento?"
      );
      if (pregunta) {
        alert(advierte);
        salir = "si";
      }
    } else {
      var vale = false;
      var formula1 = "";
      var texto =
        "¿Cuales son los componentes del " + medicamento1 + " en su fórmula?";
      while (vale == false) {
        formula1 = prompt(texto);
        if (formula1 == "" || formula1 == null) {
          texto =
            "Se debe conocer la fórmula de " +
            medicamento1 +
            " para poder prescribirlo";
        } else {
          vale = true;
        }
      }
      var vale = false;
      var texto = "¿Como se va a usar el " + medicamento1 + "?(posología)";
      while (vale == false) {
        var uso1 = prompt(texto);
        if (uso1 == "" || uso1 == null) {
          texto =
            "¿No se puede prescribir un medicamento sin dar indicaciones posológicas, por favor señalelas";
        } else {
          vale = true;
        }
      }
      var tiempo1 = prompt("¿Cuanto tiempo deberá usar " + medicamento1 + " ?");
      if (tiempo1 == "" || tiempo1 == null) {
        tiempo1 = "tiempo indefinido";
      }
      function almacen() {
        class medicamentos {
          constructor(medicamento1, formula1, uso1, tiempo1) {
            this.medicamento1 = medicamento1;
            this.formula1 = formula1;
            this.uso1 = uso1;
            this.tiempo1 = tiempo1;
          }
        }
      }
      prescripcion1 =
        renglon +
        "). -" +
        medicamento1 +
        " (" +
        formula1 +
        ") ," +
        uso1 +
        ", durante " +
        tiempo1; prescripciones = prescripciones + "\n\n" + prescripcion1;
      medicamentoscomp = medicamentoscomp + ", " + medicamento1;
      var hacer = "si";
      if (renglon >= 4) {
        alert("Al momento van:\n" + prescripciones);
      }
      if (hacer == "si") {
        var texto =
          "¿Hay más medicamentos a prescribir? al momento van " + renglon;
        var continuar = confirm(texto);
        if (continuar) {
          advierte = "Se mostaran los medicamentos prescritos en pantalla";
          renglon = renglon + 1;
          hacer = "si";
          salir = "no";
        } else {
          advierte = "Se mostaran los medicamentos prescritos en pantalla";
          hacer = "no";
          salir = "si";
        }
      }
    }
    if (renglon >= 9) {
      alert(
        "La receta esta muy cargada, mejor siga sus indicaciones en otra similar, para lo cual salga del presente programa, imprima sus indicaciones actuales y reinicie sus indicaciones"
      );
    }
  }
  if (renglon == 1) {
    prescripciones = "\n\n\n\n\n" + prescripciones;
  }
  if (renglon == 2) {
    prescripciones = "\n\n\n\n" + prescripciones;
  }
  if (renglon == 3) {
    prescripciones = "\n\n\n" + prescripciones;
  }
  if (renglon == 4) {
    prescripciones = "\n\n" + prescripciones;
  }
  if (renglon == 5) {
    prescripciones = "\n" + prescripciones;
  }
  if (renglon >= 6) {
    prescripciones = prescripciones;
  }
  agrega();
  function agrega() {
    var elemento = document.getElementById("presc1");
    elemento.innerHTML = prescripciones;
  }
}
function PoneTel(){
  Tel1=localStorage.getItem("Telefonos");
  document.getElementById("telEsc").innerHTML=Tel1
}
function acaba() {
  casInt = document.getElementById("domicilio1");
  casInt.style.textAlign = "center";
  casInt.innerHTML = DOMICILIO + "<br>Teléfonos " + TELEFONOS;
}
function imprimeA(){
  let ImpInd=""
  let Ingresados=parseInt(localStorage.getItem("ingresos"));
  let TratP
  if(valorTipo==0){
    imprime1()
  }
}
function imprimeB(){
  let ImpInd=""
  let Ingresados=parseInt(localStorage.getItem("ingresos"));
  let TratP
  if(Ingresados>1){
    TratP=localStorage.getItem("Indicacion");
    prescripcionC=TratP +". "+localStorage.getItem("Dieta");
  }else{
    prescripcionC=localStorage.getItem("Dieta")
  }
  localStorage.setItem("Indicacion",prescripcionC)
  imprime1()
}
function imprimeC(){
  let ImpInd=""
  let Ingresados=parseInt(localStorage.getItem("ingresos"));
  let TratP 
  document.getElementById("SeccImp").style.display="none";
  document.getElementById("cont2").style.display="none";
  document.getElementById("SeccImpr").style.display="none";
  precripcionC="Indicaciones para hospitalización"
  if(Ingresados>1){
    TratP=localStorage.getItem("Indicacion");
    prescripcionC=TratP +". "+localStorage.getItem("Dieta");
  }
  imprime1()
}
function imprimeD(){
  let ImpInd=""
  let Ingresados=parseInt(localStorage.getItem("ingresos"));
  let TratP 
  let uso2 = confirm(   
      "¿Se escribirán las dos partes de a receta solicitada?(Oprime True en caso afirmativo o si no se va a dar otra indicación,-oprima false-)"
  );
  if (uso2) {
    document.getElementById("cont2").style.display="none";
    prescripcionC=document.getElementById("presc1").value+". "+document.getElementById("presc2").value;
  }else{
    document.getElementById("cajacanvasB").style.display = "none";
    document.getElementById("nomMed2").style.display = "none";
    document.getElementById("datosMed2").style.display = "none";
    document.getElementById("especialidad2").style.display = "none";
    document.getElementById("escuela2").style.display = "none";
    document.getElementById("fecha2").style.display = "none";
    document.getElementById("nomp2").style.display = "none";
    document.getElementById("indica2").style.display = "none";
    document.getElementById("presc2").style.display = "none";
    document.getElementById("Final").style.display="none"
    document.getElementById("Hosp").style.display="none"
    document.getElementById("cont2").style.display="none";
    prescripcionC =document.getElementById("presc1").value;
  }
  if(Ingresados>1){
    TratP=localStorage.getItem("Indicacion");
    prescripcionC=TratP +". "+localStorage.getItem("Dieta");
  }
  imprime1();
}
function imprimeE(){
  let Ingresados=parseInt(localStorage.getItem("ingresos"));
  let TratP;
  document.getElementById("cont2").style.display="none";
  prescripcionC=document.getElementById("presc2").value;
  if(Ingresados>1){
    TratP=localStorage.getItem("Indicacion");
    prescripcionC=TratP +". "+prescripcionC;
  }
  imprime1();
}
function imprimeF(){
  let Ingresados=parseInt(localStorage.getItem("ingresos"));
  let TratP;
  document.getElementById("btnAntFam").style.display="none"
  document.getElementById("btnEduca").style.display="none"
  document.getElementById("btnLaboral").style.display="none"
  document.getElementById("btnInterrogatorio").style.display="none"
  document.getElementById("btnSigVit").style.display="none"
  document.getElementById("btnExploracion").style.display="none"
  document.getElementById("btnLab").style.display="none"
  document.getElementById("btnRX").style.display="none"
  document.getElementById("btnvaloraECG").style.display="none"
  prescripcionC=localStorage.getItem("Dieta");
  if(Ingresados>1){
    TratP=localStorage.getItem("Indicacion");
    prescripcionC=TratP +". "+prescripcionC;
  }
  imprime1();
}
function imprime1(){
  document.getElementById("SeccImp").style.display="none";
  document.getElementById("btnImpresion").style.display="none"
  window.print();
  respaldar();
}
function respaldar(){
  localStorage.setItem("Indicacion",prescripcionC);
  alert("Si quisiera dar otras indicaciones, seleccionela del siguiente menú. \r Recuerde respaldar la información, oprimiendo la última tecla del siguiernte menú");
  volver();
}
function volver(){
  window.close();
}
function RecuperaR(){
  const textoRecibido=sessionStorage.getItem("Receta");
  if(textoRecibido){
    document.getElementById("presc1").textContent=textoRecibido;
  }
  document.getElementById("dvRecup").style.visibility="hidden";
}
function escribe(){
  window.history.back();
}
function poneSignosV() {
  PresionA="";
  while (PresionA== "") {
    PresionA = prompt("Señale la presión arterial de " + nomPac);
    if (PresionA == null) {
      PresionA = "";
      PresionA = prompt(
        "Señale la presión arterial de " +
          nomPac +
          ", en formato (sistólica/diastólica"
      );
    } else if (
      (PresionA != PresionA.match(/\d{3}\/\d{2}/) && PresionA != PresionA.match(/\d{3}\/\d{3}/)) ||
      PresionA == null
    ) {
      PresionA = prompt(
        "Señale la presión arterial del paciente, en formato (sistólica/diastólica"
      );
    }
  }
  pulso = 0;
  while (pulso <= 0) {
    pulso = prompt(
      "Escriba el número de látidos por minuto(pulso por minuto) de " + nomPac
    );
    if (isNaN(pulso) || pulso >= 200 || pulso <= 30) {
      alert("Marque solo el número de látidos, del corazón ¡Sin texto!");
      pulso = 0;
    } else if (pulso <= 50 && pulso >= 29) {
      confirme = confirm("¿Está bien la frecuencia cardiaca en " + pulso + "?");
      if (confirme == false) {
        pulso = 0;
      }
    }
  }
  Temp = 0;
  while (Temp <= 0) {
    Temp = prompt("Marque la temperatura en grados centígrados de " + nomPac);
    if (isNaN(Temp) || Temp == null || Temp >= 45 || Temp <= 34) {
      alert(
        "Escriba solo el número que representa la temperatura del paciente ¡sin texto!, nomalmente entre 35 y 40"
      );
      Temp = 0;
    }
  }
  Kig = 0;
  while (Kig <= 0) {
    Kig = prompt("Escriba el peso de " + nomPac + " en Kg.g");
    if (isNaN(Kig) || Kig <= 1 || Kig >= 600) {
      alert(
        "Escriba solo el número que representa los Kg del paciente, ¡sin texto!(entre 1 y 600"
      );
      Kig = 0;
    }
  }
  est = 0;
  while (est <= 0) {
    est = prompt("Escriba la estátura del paciente en metros.centimetros");
    if (isNaN(est) || est >= 2.6 || est < 1) {
      alert(
        "Escriba solo los números que representan la estátura del paciente(entre 2.6 y 1)"
      );
      est = 0;
    }
  }
}
function poneAños() {
   edadPac = localStorage.getItem("Edad")+ " años";
}

function poneSexPac() {
  sexoP = localStorage.getItem("SexoPac");
  while (sexoP == "") {
    sexoP = prompt("Señale el sexo de " + nomPac);
    if (
      sexoP == "f" ||
      sexoP == "femenino" ||
      sexoP == "Femenino" ||
      sexoP === "FEMENINO" ||
      sexoP === "mujer"||
      sexoP==="F"
    ) {
      sexoP = "femenino";
    } else if (
      sexoP == "m" ||
      sexoP == "Masculino" ||
      sexoP == "masculino" ||
      sexoP== "MASCULINO"||
      sexoP == "hombre" ||
      sexoP == "M"
    ) {
      sexoP = "masculino";
    } else {
      alert("Favor de señalar el sexo, solo se aceptan masculino o femenino");
      sexoP = "";
    }
  }
}
function PoneMed2(){
   let medicamento1 = "";
  while (medicamento1 == "") {
    medicamento1 = prompt("¿Cual es el nombre comercial del medicamento");
    if (medicamento1 == null) {
      alert("Por favor escriba el nombre comercial del producto");
      medicamento1 = "";
    }
  }
  let presentacion = "";
  while (presentacion == "") {
    presentacion = prompt(
      "¿Cual es la presentación que desea de " +
        medicamento1 +
        "? (pastillas, tabletas, cápsulas, ampolletas etc.)"
    );
    if (presentacion == "") {
      alert("¡Por favor señale la presentación indicada!");
    }
  }
  let gramage = "";
  while (gramage == "") {
    gramage = prompt(
      "¿Cual es el gramage de la " +
        presentacion +
        "? del " +
        medicamento1 +
        ", p.ej. 500 mg ó 1,000,000 UI etc"
    );
    if (gramage == "") {
      alert(
        "Favor de escribir el gramage tanto el número como los gramos, miligramos, microgramos o unidades"
      );
      gramage = "";
    }
  }
  let formula1 = "";
  while (formula1 == "") {
    formula1 = prompt(
      "¿Cual es la fórmula (genérico) del " + medicamento1 + " ?"
    );
    if (formula1 == null) {
      alert("Señale la fórmula de " + medicamento1);
      medicamento1 = "";
    }
  }
  let uso1 = "";
  while (uso1 == "") {
    uso1 = prompt("¿Como se va usar (posología) el " + medicamento1 + " ?");
    if (uso1 == null) {
      alert("Señale como se deberá usar el " + medicamento1);
      uso1 = "";
    }
  }
  let via = "";
  while (via == "") {
    via = prompt(
      "¿Por que vía se deberá administrar el (oral, intramuscular, intravenosa etc." +
        medicamento1 +
        " ?"
    );
    if (via == null) {
      alert("Señale la vía de administración de " + medicamento1);
      via = "";
    }
  }
  let tiempo = "";
  while (tiempo == "") {
    tiempo = prompt("¿Cuanto tiempo va a usar el " + medicamento1 + " ?");
    if (tiempo == null) {
      alert("Por favor señale el tiempo de uso de " + medicamento1);
      tiempo = "";
    }
  }
  let cajas = 0;
  while (cajas == 0) {
    cajas = prompt("¿Número de cajas de " + medicamento1 + "?");
    if (cajas == "") {
      alert(
        "Favor de poner un número de envases o cajas que se deberán usar por el paciente"
      );
      cajas = 0;
    }
    if (isNaN(cajas)) {
      alert(
        "Por favor solo marque el número de cajas o envases que se indicarán, ¡sin texto!"
      );
      cajas = 0;
    }
  }
  let contenido = 0;
  while (contenido == 0) {
    contenido = prompt(
      "Marque el número de " +
        presentacion +
        ", contenidos en cada caja o envase"
    );
    if (contenido == "") {
      alert(
        "¡Por favor marque el número de elementos contenidos en el envase!"
      );
      contenido = 0;
    }
    if (isNaN(contenido)) {
      alert(
        "Solo indique el número de elementos contenidos en cada envase, ¡sin texto!"
      );
      contenido = 0;
    }
  }
  prescripcionC =
    "\n\n\n\n" +
    cajas +
    " caja o envase con " +
    contenido +
    "  " +
    presentacion +
    " de: \n" +
    medicamento1 +
    " (" +
    formula1 +
    ") " +
    " de " +
    gramage +
    "\n" +
    uso1 +
    " por " +
    via +
    " " +
    tiempo; 
}
function PoneMas(){
   SignosV= "T.A. "+PresionA+" mm de Hg, F.C. "+pulso+" por '. Temp. "+Temp+"°C. Peso "+Kig+" Kg. Estatura "+est+"M."
   document.getElementById("fechNacP").innerText=feNac+". De " + edadPac ;
   document.getElementById("sigVit").innerHTML=SignosV+" -Sexo: "+sexoP;
   document.getElementById("pDx").innerHTML="Con Dx de "+Diagnostico;
   document.getElementById("presc1").innerHTML=prescripcionC
   document.getElementById("presc2").innerHTML=prescripcionC
}
function poneimgECG(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ECGnormal.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function poneDatosN(){
  alert("Hola");
}
function antefam() {
  let formulario = document.getElementById("familia");
  let checkboxes = formulario.querySelectorAll(
    'input[type="checkbox"][name="antfam"]'
  );
  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      while (variedad == "") {
        variedad = prompt(
          "¿Que tipo o variedad de " +
            checkbox.value +
            " es o fue, la presentada por sus familiares?"
        );
        familiar = prompt(
          "¿Que familiares fueron o son los afectados por " +
            checkbox.value +
            " clasificados como " +
            variedad +
            "?"
        );
        relacion = prompt(
          "Que tan cercana es o fue la relación con su(s) (califique el grado) " +
            familiar +
            " afectado(s) de " +
            checkbox.value +
            " " +
            variedad +
            "?"
        );
      }
      if (antecedente == "") {
        antecedente =
          "Antecedente familiar de " +
          checkbox.value +
          ", diagnosticada como " +
          variedad +
          " en " +
          familiar +
          ", con quien mantiene o mantuvo una relación " +
          relacion +
          ".";
      } else {
        antecedente =
          antecedente +
          ", tambien " +
          checkbox.value +
          ", diagnosticada como " +
          variedad +
          " en " +
          familiar +
          ", con quien mantiene o mantuvo una relación " +
          relacion +
          ".";
      }
      variedad = "";
      familiar = "";
      relacion = "";
    }
  });
  if (antecedentes != "") {
    document.getElementById("antecedentes").innerHTML = antecedente;
  } else {
    document.getElementById("antecedentes").innerHTML =
      "Niega antecedentes familiares";
  }
  antFam=antecedentes;
  document.getElementById("btnAntFam").style.display="none";
}

// Introducción de datos de los antecedentes patológicos personales
numInc = 0;
function alergia(enfermedad) {
  var tipo = prompt("¿Señale la causa de la " + enfermedad + "?");
  if (tipo == "" || tipo == null) {
    tipo = "causas desconocidas";
  }
  cuando = 0;
  while (cuando <= 0) {
    var cuando = prompt(
      "¿Desde que edad padece la " +
        enfermedad +
        " (años) a " +
        tipo.toLowerCase() +
        "?"
    );
    if (cuando == null) {
      cuando = "ignora el momento de aparición";
    }
    if (isNaN(cuando)) {
      cuando = 0;
    }
  }
  var como = prompt("¿Como se manifiesta la " + enfermedad + "?");
  if (como == "" || como == null) {
    como = "signos y síntomas inespecificos";
  }
  var resumenale =
    enfermedad +
    " a " +
    tipo +
    ", desde los " +
    cuando.toLowerCase() +
    " años, manifestada por " +
    como.toLowerCase();
  if (numInc >= 1) {
    antPP = antPP + ", " + resumenale;
  } else {
    antPP = "Antecedentes personales: " + resumenale;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function caries() {
  var tipo = 0;
  while (tipo <= 0) {
    tipo = prompt("¿Cuantas piezas considera usted tener cariadas?");
    if (isNaN(tipo) || tipo == null) {
      alert("¡Señale solamente un número!, por favor");
      tipo = 0;
    }
  }
  var cuando = confirm("¿Recibe tratamiento dental actualmente? (Confirmar='Aceptar', negar='cancelar')");
  if (cuando) {
    var resumencarie =
      "caries dentales en " +
      tipo +
      " piezas, actualmente bajo tratamiento dental";
  } else {
    var resumencarie =
      "caries dentales en " +
      tipo +
      " piezas, actualmente sin tratamiento dental";
  }
  if (numInc >= 1) {
    antPP = antPP + " " + resumencarie;
  } else {
    antPP = "Antecedentes personales de: " + resumencarie;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function amigdalas() {
  var tipo = prompt("¿Que tan seguido se enferma de las amigdalas?");
  if (tipo == "" || tipo == null) {
    tipo = "no especificada";
  }
  var ultima = prompt("¿Hace cuando tuvo el último cuadro?");
  if (ultima == "" || ultima == null) {
    ultima = "tiempo no especificado";
  }
  var resumenAmi =
    " amigdalitis de repetición, con una frecuencia de " +
    tipo.toLowerCase() +
    ", con último cuadro hace " +
    ultima.toLowerCase();
  var trata = confirm("¿Ha recibido algún tratamiento médico?(Confirmar='Aceptar', negar='cancelar')");
  if (trata) {
    var trata2 = prompt(
      "Señale el tratamiento médico para la amigdalitis crónica"
    );
    resumenAmi =
      resumenAmi + ", con tratamiento médico con " + trata2.toLowerCase();
  } else {
    resumenAmi = resumenAmi + ", sin tratamiento médico";
  }
  if (numInc >= 1) {
    antPP = antPP + ", " + resumenAmi;
  } else {
    antPP = "Antecedentes personales de: " + ", " + resumenAmi;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function respOr(enfermedad) {
  var porque = prompt(
    "¿Que diagnóstico tiene, para explicar la " + enfermedad + " ?"
  );
  if (porque == "" || porque == null) {
    porque = "diagnóstico desconocido";
  }
  numInc = numInc + 1;
  var cuando = 0;
  while (cuando <= 0) {
    var cuando = prompt(
      "¿Desde que edad, padece de " +
        enfermedad +
        " secundaria a " +
        porque.toLowerCase() +
        "?"
    );
    if (cuando == null) {
      alert(
        "Señale el número de años aproximado a la que inicio con " + enfermedad
      );
    }
    if (isNaN(cuando)) {
      cuando = 0;
    }
  }
  var trata = confirm(
    "¿Tiene algún tratamiento médico para control de la " + enfermedad + " ? (Confirmar='Aceptar', negar='cancelar')"
  );
  var resumenRespO =
    " presenta " +
    enfermedad +
    " por " +
    porque.toLowerCase() +
    ", desde los " +
    cuando.toLowerCase() +
    " años,";
  if (trata) {
    var trata2 = prompt(
      "Señale el tratamiento médico para este tipo de " + enfermedad + " ?"
    );
    resumenRespO =
      resumenRespO + " bajo tratamiento médico con " + trata2.toLowerCase();
  } else {
    resumenRespO = resumenRespO + " sin tratamiento médico";
  }
  if (numInc >= 1) {
    antPP = antPP + ", " + resumenRespO;
  } else {
    antPP = "Antecedentes personales de: " + ", " + resumenRespO;
  }
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function tosC(enfermedad) {
  var cuando = 0;
  while (cuando <= 0) {
    cuando = prompt("¿Desde que edad presenta " + enfermedad + "? (solo indique el número de años 'número solo'");
    if (isNaN(cuando) || cuando == null) {
      alert("¡Favor de usar un número que refleje los años cumplidos!");
      cuando = 0;
    }
  }
  var resumenTosP = enfermedad + " desde los " + cuando + " años";
  var caracteristica = confirm("¿La " + enfermedad + " es seca?");
  if (caracteristica) {
    resumenTosP = resumenTosP + " seca, no productiva";
  } else if (caracteristica == false) {
    var flema = prompt(
      "¿De que característica es la secreción producida por la " +
        enfermedad +
        "?"
    );
    resumenTosP =
      resumenTosP +
      " huméda, productiva de espectoración " +
      flema.toLowerCase();
  }
  var frecuencia = confirm("¿Se incrementa en alguna hora del día ?(Confirmar='Aceptar', negar='cancelar')");
  if (frecuencia) {
    var horaTos = prompt("¿A que hora del día es más intensa?");
    resumenTosP = resumenTosP + ", de predomino " + horaTos.toLowerCase();
  } else {
    resumenTosP = resumenTosP + " sin horario especifico";
  }
  var sintAcom = confirm(
    "¿Hay algún síntoma acompañante con está " + enfermedad + "?"
  );
  if (sintAcom) {
    var sintoma = prompt("¿Que síntomas acompañan a la " + enfermedad + "?");
    resumenTosP = resumenTosP + ", que se acompaña de " + sintoma.toLowerCase();
  } else {
    resumenTosP = resumenTosP + ", sin síntomas acompañantes";
  }
  var trata = confirm(
    "¿Recibe algún tratamiento médico para está " + enfermedad + "? (Confirmar='Aceptar', negar='cancelar')"
  );
  if (trata) {
    var trata2 = prompt("Señale el tratamiento para la " + enfermedad);
    resumenTosP =
      resumenTosP + ", bajo tratamiento médico con " + trata2.toLowerCase();
  } else {
    resumenTosP = resumenTosP + ", sin tratamiento médico";
  }
  if (numInc >= 1) {
    antPP = antPP + ", " + resumenTosP;
  } else {
    antPP = "Antecedentes personales de: " + ", " + resumenTosP;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function tubPers(enfermedad) {
  var Dx = 0;
  while (Dx <= 0) {
    Dx = prompt(
      "¿A que edad padecio(se le diagnostico) la " + enfermedad + "? ´indique solo el número de años ´"
    );
    if (isNaN(Dx)) {
      alert(
        "Por favor marque solo un número, que refleje la edad en años del paciente"
      );
      Dx = 0;
    }
  }
  var tipo = prompt(
    "¿En que órgano se localiza la " +
      enfermedad +
      "? (pulmón, riñón, peritoneo etc.)"
  );
  if (tipo == "" || tipo == null) {
    tipo == "de órgano(s) no especificado(s)";
  }
  var trata = confirm(
    "¿Recibio algún tratamiento médico para la " + enfermedad + " ? (Confirmar='Aceptar', negar='cancelar')"
  );
  var control = confirm(
    "¿Lleva vigilancia epidemiológica de " + enfermedad + "? (Confirmar='Aceptar', negar='cancelar')"
  );
  var resumenTbP =
    " tuberculosis desde los " + Dx + " de edad , de " + tipo.toLowerCase();
  if (trata) {
    var trata2 = prompt("Señale el tratamiento médico");
    resumenTbP =
      resumenTbP + ", con tratamiento médico con " + trata2.toLowerCase();
  } else {
    resumenTbP = resumenTbP + ", sin tratamiento médico";
  }
  if (control) {
    resumenTbP = resumenTbP + ", con control epidemiológico";
  } else {
    resumenTbP = resumenTbP + ", sin control epidemiológico";
  }
  if (numInc >= 1) {
    antPP = antPP + ", " + resumenTbP;
  } else {
    "Antecedentes personales de: " + ", " + resumenTbP;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}

function diarreas(enfermedad, sintoma) {
  var edad = "";
  edad = prompt(
    "Desde hace cuanto tiempo presenta las " + enfermedad.toLowerCase()
  );
  if (edad == "" || edad == null) {
    edad = "tiempo no especificado";
  }
  var tipo = 0;
  while (tipo <= 0) {
    tipo = prompt("¿Hasta cuantas " + sintoma + " presenta al día?");
    if (isNaN(tipo) || tipo == null) {
      alert(
        "Favor de especificar un número, que exprese el número de " +
          sintoma +
          " promedio, que tenga en un día"
      );
      tipo = 0;
    }
  }
  var cantidad = prompt(
    "¿Cuantas veces al mes ó al año se presentan esos cuadros?(señale la frecuencia por semana o por mes(aclare)"
  );
  if (cantidad == "" || cantidad == null) {
    cantidad = " número idefinido de veces por año";
  }
  var trata = confirm(
    "¿Se está dando algún tratamiento médico para  esas " + enfermedad + "? (Confirmar='Aceptar', negar='cancelar')"
  );
  var resumenDiar =
    enfermedad +
    " caracterizada por " +
    sintoma +
    " de repetición de hasta " +
    tipo.toLowerCase() +
    " al día y de hasta " +
    cantidad.toLowerCase() +
    " desde hace " +
    edad;
  if (trata) {
    var trata2 = prompt("Señale el tratamiento medico");
    resumenDiar =
      resumenDiar +
      ", con estudio y control médico con " +
      trata2.toLowerCase();
  } else {
    resumenDiar = resumenDiar + ", sin estudio ni control médico";
  }
  if (trata == false) {
    resumenDiar =
      resumenDiar +
      ", sin especificar si se hizo algún estudio o control médico";
  }
  if (numInc >= 1) {
    antPP = antPP + resumenDiar;
  } else {
    antPP = antPP + ", " + resumenDiar;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function parasitosI() {
  var tipo = prompt("¿Que tipo de parasito es el que tuvo o tiene?");
  if (tipo == "" || tipo == null) {
    tipo = "parasitos no definidos";
  }
  var trata = confirm("Recibe o recibio algún tratamiento médico (Confirmar='Aceptar', negar='cancelar')");
  if (trata) {
    var trata2 = prompt("Señale el tratamiento médico");
    var resumenParas =
      "Parasitosis por " +
      tipo.toLowerCase() +
      ", tratada medicamente con " +
      trata2.toLowerCase();
  } else {
    var resumenParas =
      "Parasitosis por " + tipo.toLowerCase() + ", sin tratamiento médico";
  }
  if (numInc >= 1) {
    antPP = antPP + ", " + resumenParas;
  } else {
    "Antecedentes personales de: " + ", " + resumenParas;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function hepatitis(enfermedad) {
  var tipo = prompt(
    "¿Cual es o fue la variedad de " + enfermedad + " que presentó(á)?"
  );
  if (tipo == "" || tipo == null) {
    tipo = "no especificada";
  }
  var trata = confirm(
    "¿Recibio tratamiento médico, para la " + enfermedad + "?"
  );
  var tiempo = 0;
  while (tiempo <= 0) {
    tiempo = prompt("¿A que edad se le diagnóstico la " + enfermedad + "?");
    if (isNaN(tiempo) || tiempo == null) {
      alert(
        "Por favor señale un número que refleje la edad del paciente al sufrir la " +
          enfermedad
      );
      tiempo = 0;
    }
  }
  var resumenHepat =
    enfermedad +
    " de tipo " +
    tipo +
    ", diagnosticada a los " +
    tiempo +
    " años";
  if (trata) {
    var trata2 = prompt("Describa el tratamiento médico prescrito");
    trata2 = ", tratada a base de " + trata2;
    resumenHepat = resumenHepat + "  " + trata2;
  } else {
    resumenHepat = resumenHepat + ", sin tratamiento médico";
  }
  var secuelas = confirm("La " + enfermedad + " dejo alguna secuela (Confirmar='Aceptar', negar='cancelar')");
  if (secuelas) {
    var secuela2 = prompt("Describa la secuela producida por la " + enfermedad);
    if (secuela2 != "" || secuela2 != null)
      resumenHepat = resumenHepat + " que dejo como secuela " + secuela2;
  } else {
    resumenHepat = resumenHepat + " que dejo secuelas no especificadas";
  }
  var obs = confirm("¿Lleva observación médica de la " + enfermedad + "? (Confirmar='Aceptar', negar='cancelar')");
  if (obs) {
    var osb2 = prompt("Señale el tipo de observación clínica ");
    resumenHepat =
      resumenHepat +
      ", con observación clínica posterior con " +
      osb2.toLowerCase();
  } else {
    resumenHepat = resumenHepat + ", sin observación clínica posterior";
  }
  if (numInc >= 1) {
    antPP = antPP + ", " + resumenHepat;
  } else {
    antPP = "Antecedentes personales de  " + resumenHepat;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function convulsiones() {
  var tipo = prompt(
    "¿De que tipo son las convulsiones?(generalizadas, parciales, ausencias etc)"
  );
  if (tipo == "" || tipo == null) {
    tipo = " no especificado";
  }
  var tiempo = 0;
  while (tiempo <= 0) {
    tiempo = prompt("¿Desde que edad padece las convulsiones? (indique el número de años que tenia cuando aparecio el problema)");
    if (isNaN(tiempo) || tiempo == null) {
      alert("Señale con un número, la edad de inicio de las convulsiones");
      tiempo = 0;
    }
  }
  var duracion = prompt("¿Cuanto dura cada crisis convulsiva?");
  if (duracion == "" || duracion == null) {
    duracion = "tiempo no especificado";
  }
  var resumenConv =
    "crisis convulsivas de tipo " +
    tipo.toLowerCase() +
    ", desde los " +
    tiempo.toLowerCase() +
    " años, con una duración de " +
    duracion.toLowerCase() +
    " cada crisis";
  alert(resumenConv);
  var periodoP = confirm("¿Hay periodo posictal? (Confirmar='Aceptar', negar='cancelar')");
  if (periodoP) {
    var duraP = prompt("¿De hasta cuanto tiempo es el periodo posictal?");
    resumenConv =
      resumenConv + ", con periodo posictal de " + duraP.toLowerCase();
  } else {
    resumenConv = resumenConv + ", sin periodo posictal";
  }
  var trata = confirm("¿Recibe tratamiento médico?");
  if (trata) {
    var trata2 = prompt("Señale el tratamiento médico que recibe");
    resumenConv =
      resumenConv + ", tratamiento médico a base de " + trata2.toLowerCase();
  } else {
    resumenConv = resumenConv + ", sin tratamiento medico";
  }

  if (numInc >= 1) {
    antPP = antPP + ", " + resumenConv;
  } else {
    antPP = "Antecedente patológico de " + resumenConv;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function mutilacion(enfermedad) {
  var tipo = prompt("¿En que parte del cuerpo es la " + enfermedad + "?");
  if (tipo == "" || tipo == null) {
    tipo = "parte no especificada";
  }
  var porque = prompt("¿Cual fue la causa de la " + enfermedad + "?");
  if (porque == "||porque==null") {
    porque = "causa desconocida";
  }
  var edad = 0;
  while (edad <= 0) {
    edad = prompt("¿A que edad sufrio la " + enfermedad + "? (indique el número de años unicamente)");
    if (isNaN(edad)) {
      alert(
        "Por favor marque un número que refleje la edad del paciente al sufrir la " +
          enfermedad
      );
    }
  }
  var resumenMutil =
    enfermedad +
    " con ausencia de " +
    tipo.toLowerCase() +
    " por " +
    porque.toLowerCase() +
    " desde los " +
    edad +
    " años de edad";
  var protesis = confirm(
    "¿Usa algún tipo de protesis para su " + enfermedad + "? (Confirmar='Aceptar', negar='cancelar')"
  );
  if (protesis) {
    var prot2 = prompt("Tipo de protesis que usa ");
    resumenMutil = resumenMutil + ", por lo cual usa " + prot2.toLowerCase();
  }
  var trata = confirm(
    "¿Lleva tratamiento de fisioterapia para la " + enfermedad + "?"
  );
  if (trata) {
    resumenMutil = resumenMutil + ", con tratamiento de fisioterapia";
  }
  if (numInc >= 1) {
    antPP = antPP + resumenMutil;
  } else {
    antPP = "Antecedetes patológicos de  " + resumenMutil;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function malformacion() {
  var resumenMalf = "";
  var tipo = prompt("¿Que parte del cuerpo tiene la malformación?");
  if (tipo == "" || tipo == null) {
    tipo = "tipo no especificado";
  }
  var genet = confirm("¿La malformación es de origen genético? (Confirmar='Aceptar', negar='cancelar')");
  if (genet) {
    porque = " de origen genético";
    resumenMalf =
      "Malformación de " +
      tipo.toLowerCase() +
      porque.toLowerCase() +
      " desde el nacimiento";
  } else {
    var porque = prompt("¿Cual fue la causa de la malformación?");
    if (porque == "" || porque == null) {
      porque = "causa desconocida";
    }
    var edad = 0;
    while (edad <= 0) {
      edad = prompt("¿A que edad sufrio la malformación?");
      if (isNaN(edad)) {
        alert("Porfavor marque un número, que refleje la edad");
        edad = 0;
      }
      resumenMalf =
        "Malformación de " +
        tipo.toLowerCase() +
        " por " +
        porque.toLowerCase() +
        " desde los " +
        edad +
        " años";
    }
  }
  var protesis = confirm("¿Usa algún tipo de protesis para su malformación? (Confirmar='Aceptar', negar='cancelar')");
  if (protesis) {
    var prot2 = prompt("Tipo de protesis que usa ");
    resumenMalf = resumenMalf + ", por lo cual usa " + prot2.toLowerCase();
  }
  var trata = confirm(
    "¿Lleva tratamiento de fisioterapia para la malformación?"
  );
  if (trata) {
    resumenMalf = resumenMalf + ", con tratamiento de fisioterapia";
  }
  if (numInc >= 1) {
    antPP = antPP + "," + resumenMalf;
  } else {
    antPP = "antecedente patológico de " + resumenMalf;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}

function colecistitis() {
  var edad = 0;
  quiru = "";
  while (edad <= 0) {
    edad = prompt(
      "¿A que edad sufrio, o desde que edad, sufre de la colecistitis?"
    );
    if (isNaN(edad)) {
      alert("Señale un número que refleje la edad del paciente");
      edad = 0;
    }
  }
  var resumenCole = "Colecistitis desde los " + edad + " años ";
  var trata = prompt("¿Recibio tratamiento quirúrgico para la colecistitis? (Confirmar='Aceptar', negar='cancelar')");
  if (trata.toLowerCase() == "si") {
    var quiru = prompt("Señale el tipo de cirugía realizada");
  } else if (trata.toLowerCase() == "no") {
    var trata2 = confirm("Lleva algún tratamiento médico para la colecistitis");
    alert(resumenCole);
    if (trata2) {
      var medicam = prompt("Señale el tratamiento medico ");
      resumenCole =
        resumenCole +
        ", controlado con tratamiento médico a base de " +
        medicam.toLowerCase();
    } else {
      resumenCole = resumenCole + ", sin tratamiento médico";
    }
  } else {
    resumenCole = resumenCole + ", sin tratamiento especificado";
  }
  var complica = confirm(
    "¿Tuvo o tiene alguna complicación por la colecistitis? (Confirmar='Aceptar', negar='cancelar')"
  );
  if (complica) {
    var complica2 = prompt("Describa la complicación de la colecistitis");
    resumenCole = resumenCole + ", complicada con " + complica2;
  }
  var secuela = confirm("¿Padece alguna secuela secundaria a la colecistitis? (Confirmar='Aceptar', negar='cancelar')");
  if (secuela) {
    var secuela2 = prompt(
      "Describa la secuela de la atención de la colecistitis, o que dejo la enfermedad"
    );
    resumenCole =
      resumenCole + ", que presenta como secuela " + secuela2.toLowerCase();
  }
  if (numInc >= 1) {
    antPP = antPP + resumenCole;
  } else {
    antPP = "Antecedente patológico de  " + resumenCole;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function apendicitis() {
  var edad = 0;
  texto = "¿A que edad sufrio la apendicitis?";
  while (edad <= 0) {
    edad = prompt(texto);
    if (isNaN(edad)) {
      texto =
        "Señale un número, sin texto, que revele la edad a la que se sufrio la apendicitis";
      edad = 0;
    }
  }
  var resumenApe = "Apendicitis a los " + edad + " años";
  var complica = confirm("¿Tuvo alguna complicación por la apendicitis? (Confirmar='Aceptar', negar='cancelar')");
  var complica2 = "";
  if (complica) {
    complica2 = prompt("Describa la complicación provocada por la apendicitis");
    if (complica2 != "" && complica2 != null) {
      resumenApe = resumenApe + ", complicada con " + complica2.toLowerCase();
    } else {
      resumenApe = resumenApe + ", complicada";
    }
  }
  var secuela = confirm("¿Tuvo alguna secuela posterior a la apendicectomía? (Confirmar='Aceptar', negar='cancelar')");
  var secuela2 = ";";
  if (secuela) {
    var secuela2 = prompt("Señale la complicación postoperatoria presentada");
    if (secuela2 != "" && secuela2 != null) {
      resumenApe =
        resumenApe +
        ", con secuela posterior consistente en " +
        secuela2.toLowerCase();
    } else {
      resumenApe = resumenApe + ", con secuela que desconoce";
    }
  }
  if (numInc >= 1) {
    antPP = antPP + ", " + resumenApe;
  } else {
    antPP = "Antecdentes patologicos de: " + resumenApe;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function transfusion() {
  var edad = 0;
  var resumenTransfr = "";
  while (edad <= 0) {
    edad = prompt(
      "¿A que edad se le aplico alguna transfusión de productos hemáticos?"
    );
    if (isNaN(edad)) {
      alert("Señale el número(Solo un número) de años que tenia cuando se alico la transfusión hemática")
      edad = 0;
    }
  }
  var localiza = "";
  while (localiza == "") {
    localiza = prompt("¿Que producto fue el transfundido? ");
    if (localiza != "") {
      resumenTransfr =
        "Transfunción a los " + edad + " años de edad, de " + localiza;
    } else {
      resumenTransfr =
        "Transfusión a los " +
        edad +
        " años, sin conocer el producto tranfundido";
    }
  }
  var unidades = 0;
  while (unidades <= 0) {
    unidades = prompt(
      "Señale el numero de unidades de " + localiza + " se aplicaron"
    );
    if (isNaN(unidades) || unidades == null) {
      alert("Por favor señale el número de unidades");
      unidades = 0;
    }
  }
  var complica = confirm("¿Hubo complicaciones? (Confirmar='Aceptar', negar='cancelar') ");
  if (complica) {
    var complica2 = prompt(
      "Describa la complicación presentada por la transfusión"
    );
    resumenTransfr = resumenTransfr + ", complicada con " + complica2;
  } else {
    resumenTransfr = resumenTransfr + ",sin complicaciones aparentes";
  }
  if (numInc >= 1) {
    antPP = antPP + ", " + resumenTransfr;
  } else {
    antPP = "Antecedente patológico de  " + resumenTransfr;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function otrasPat() {
  var otraEnf = "";
  while (otraEnf == "") {
    otraEnf = prompt(
      "¿Que otra enfermedad ha padecido?, aparte de las antes señaladas"
    );
    if (otraEnf == null) {
      otraEnf = "";
    }
  }
  var trata = "";
  while (trata == "") {
    trata = prompt("¿Que tratamiento se le dio a " + otraEnf);
    if (trata == null) {
      alert("Por favor señale el tratamiento dado a su enfermedad");
      trata = "";
    }
  }
  var edad = 0;
  while (edad == 0) {
    edad = prompt("¿Cuantos años tenia cuando sufrio " + otraEnf + "?");
    if (isNaN(edad) || edad == null) {
      edad = 0;
    }
  }
  var otraEnferm =
    "Refiere haber padecido " +
    otraEnf +
    " que fue tratada con " +
    trata +
    " a los " +
    edad +
    " años ";
  if (numInc >= 1) {
    antPP = antPP + ", " + otraEnferm;
  } else {
    antPP = "Antecedente patológico de  " + otraEnferm;
  }
  numInc = numInc + 1;
  var resumen = document.getElementById("antecedentesP");
  resumen.innerHTML = antPP;
}
function niegaPat() {
  antpp =
    "Antecedentes patológicos negados tanto quirírgicos como alérgicos y transfusionales";
}
//Introducción de adicciones
numInc = 0;
antPnP = "";
function adiccion(tipoAd, sustancia) {
  var tipo = "";
  while (tipo == "") {
    tipo = prompt(
      "¿Que tipo de " +
        tipoAd +
        " acostumbra usted? (" +
        sustancia +
        ") consumir"
    );
    if (tipo == null) {
      tipo = "";
    }
  }
  var tiempo = "";
  while (tiempo == "") {
    tiempo = prompt("¿Cual es la frecuencia del consumo de " + tipo + "?");
    if (tiempo == null) {
      tiempo = "";
    }
  }
  var edadi = 0;
  while (edadi <= 0||isNaN(edadi)) {
    edadi = prompt(
      "¿Cuantos años tenia cuando incio la adicción a " + tipo + "?"
    );
    if (edadi <= 0) {
      alert(
        "Por favor marque un número que refleje la edad de inicio a " + tipo
      );
    }55
  }
  var edadf = 0;
  while (edadf <= 0||isNaN(edadf)) {
    edadf = prompt("¿Cuantos años tenia del último consumo de " + tipo + "?");
    if (edadf <= 0) {
      alert(
        "Por favor marque un número que refleje la edad de último consumo de " +
          tipo
      );
    }
  }
  var consumo = parseInt(edadf) - parseInt(edadi);
  var vicio =
    "Adicto a " +
    tipoAd +
    " de " +
    tipo +
    ", con consumo " +
    tiempo +
    ", desde los " +
    edadi +
    " años de edad, continuandolo durante " +
    consumo +
    " años";
  numInc = numInc + 1;
  if (numInc <= 1 && vicio != "") {
    antPnP = "Antecedente no patológico de  " + vicio;
  } else if (numInc >= 1.1 || vicio != "") {
    antPnP = antPnP + ", " + vicio;
  }
  var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antPnP;
  if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antPnP;
  }
}
//Introducción de datos personales no patológicos pero que pueden influir en el estado patológico
function medioH(medio) {
   antPnP="";
  if (numInc >= 1) {
    antPnP = antPnP + ", con vivienda en " + medio;
  } else {
    antPnP = "Antecedente no patológico de vivienda en " + medio;
  }
  numInc = numInc + 1;
if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antPnP;
  }
  var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antHig;
}
function matCons(tipoCo) {
  antPnP="";
  if (numInc >= 1) {
    antPnP = antPnP + ", habitación  construida con " + tipoCo;
  } else {
    antPnP = "Antecedente no patológico de vivienda construida con  " + tipoCo;
  }
  numInc = numInc + 1;
  if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antPnP;
  }
   var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antHig;
}

function convive(tipoAn, ejemplo) {
  antPnP="";
  var tipo = "";
  while (tipo == "") {
    tipo = prompt(
      "Señale el " +
        tipoAn +
        " con el que convive como mascota (" +
        ejemplo +
        ")"
    );
    if (tipo == null) {
      tipo = "";
    }
  }
  if (numInc >= 1) {
    antPnP = antPnP + ", convivencia con " + tipo;
  } else {
    antPnP = "Antecedente no patológico de convivencia con  " + tipo;
  }
  numInc = numInc + 1;
  if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antPnP;
  }
  var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antHig;
}
function lavaB() {
  antPnP = "Higiene deficiente con ascinamiento y promiscuidad";
 
  if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antHig;
  }
  var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antHig;
}
function lavaM() {
   antPnP="";
  frec = 0;
  antPnP = antPnP + "Higiene deficiente con ascinamiento";
  var resumen = document.getElementById("antecedentesH");
  if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antPnP;
  }
  var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antHig;
}
function lavaC() {
   antPnP="Higiene deficiente sin ascinamiento ni promiscuidad";
  antPnP = antPnP + "";
  if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antPnP;
  }
  var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antHig;
}
function lavaR() {
  antPnP = " Higiene adecuada";
  if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antPnP;
  }
  var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antHig;
}
function tdieta(tipo) {
   antPnP="";
  var tipoDieta = "";
  if (tipo == "t1") {
    tipoDieta = "Dieta variada y balanceada ";
  } else if (tipo == "t2") {
      tipoDieta = "Dieta con predominio de carbohidratos";
  } else if (tipo == "t3") {
      tipoDieta = "Dieta con predominio de lípidos";
  } else if (tipo == "t4") {
      tipoDieta = "Dieta con predominio de proteinas";
  }
  antPnP = antPnP + ". " + tipoDieta;
  numInc = numInc + 1;
  if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antPnP;
  }
  var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antHig;
}
function tsexo(tsex) {
   antPnP="";
  var tipoSex = "";
  if (tsex == "s1") {
    tipoSex = ". Con conducta sexual celibato";
  } else if (tsex == "s2") {
    tipoSex = ". Con conducta sexual heterosexual";
  } else if (tsex == "s3") {
    tipoSex = ". Con conducta sexual homosexual";
  } else if (tsex == "s4") {
    tipoSex = ". Con conducta sexual bisexual";
  }
  antPnP = antPnP + tipoSex;
  numInc = numInc + 1;
  if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antPnP;
  }
  var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antHig;
}
function deporte(tdep) {
   antPnP="";
  var tipoDep = "";
  if ((tdep == "d1")) {
    tipoDep = ". Con nula actividad física";
  } else if ((tdep == "d2")) {
    tipoDep = ". Con poca actividad física";
  } else if ((tdep == "d3")) {
    tipoDep = ". Con adecuada actividad física";
  } else if ((tdep =="d4")) {
    tipoDep = ". Con mucha actividad física";
  } else if ((tdep == "d5")) {
    tipoDep = ". Con actividad física de atleta";
  }
  antPnP = antPnP + tipoDep;
  numInc = numInc + 1;
  if(antHig==""){
    antHig=antPnP
  }else{
    antHig=antHig+". "+antPnP;
  }
  var resumen = document.getElementById("antecedentesH");
  resumen.innerHTML = antHig;
}
function tipescolar(esc) {
  let tEsc = "";
  if (esc == "tes0") {
    tEsc = "Con escolaridad nula, actualmente analfabeta";
  } else if (esc == "tes1") {
    tEsc = "Sin escolaridad pero sabe leer, aunque no escribir";
  } else if (esc == "tes2") {
    tEsc = "Con escolaridad nula pero sabe leer y escribir";
  } else if (esc == "tes3") {
    tEsc = "Con escolaridad primaria incompleta";
  } else if (esc == "tes4") {
    tEsc = "Con escolaridad primaria completa";
  } else if (esc == "tes5") {
    tEsc = "Con escolaridad secundaria incompleta";
  } else if (esc == "tes6") {
    tEsc = "Con escolaridad secundaria completa";
  } else if (esc == "tes7") {
    tEsc = "Con escolaridad preparatoria incompleta";
  } else if (esc == "tes8") {
    tEsc = "Con escolaridad preparatoria completa";
  }
  antEsc = tEsc;
  var resumen = document.getElementById("antecedentesPdCL");
  resumen.innerHTML =tEsc;
}
function profesional() {
  let profesionPac="";
  let formulario = document.getElementById("Profesion");
  let checkboxes = formulario.querySelectorAll('input[type="checkbox"][name="EduA"]');
  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      while (variedad == "") {
        variedad = prompt("¿Que " + checkbox.value + " estudio  ?");
      }
      if (antecedente == "") {
        antecedente =
          "Con estudios de " + checkbox.value + " (" + variedad + ")";
      } else {
        antecedente =
          antecedente +
          ", tambien con " +
          checkbox.value +
          ", ( " +
          variedad +
          " ) ";
      }
      if(profesionPac==""){
       profesionPac=antecedente;
      }else{
        profesionPac=profesionPac + " "+antecedente;
      }
      antecedente = "";  
      variedad="";
    }
  }); 
  if(antEsc==""){
    antEsc=profesionPac;
  }else{
    antEsc=antEsc+ " y "+ profesionPac;
  }
  var resumen = document.getElementById("antecedentesPdCL");
  resumen.innerHTML = antEsc;
  document.getElementById("btnEduca").style.display="none";
}
numInc = 0;
let conducta = "";
let conducta2 = "";
function laboral(prob) {
  let formulario = document.getElementById("laboral");
  let checkboxes = formulario.querySelectorAll(
    'input[type="checkbox"][name="RiesgoL"]'
  );
  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      while (conducta == "") {
        conducta = prompt(
          "¿Cual es la comorbilidad laboral por (el/la) " + checkbox.value+"?"
        );
      }
      if (conducta2 == "") {
        conducta2 =
          "Con comorbilidad a(l)/(la) " +
          checkbox.value +
          " que le provoca " +
          conducta;
      } else {
        conducta2 =
          conducta2 +
          ", tambien con comorbilidad a(l)/la " +
          checkbox.value +
          " que le provoca " +
          conducta;
      }
      conducta = "";
    }
  });
  if(antEsc!=""){
    conducta2 = antEsc+". "+conducta2;
  }
  document.getElementById("antecedentesPdCL").innerHTML = conducta2;
  document.getElementById("btnLaboral").style.display="none"
}
function InterrogaP(){
  let sintomaAs=""
  let semiologia=""
  let formulario = document.getElementById("Interrogatorio");  
  let checkboxes = formulario.querySelectorAll(
  'input[type="checkbox"][name="interroga"]'
  );
  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      while (sintomaAs == "") {
        sintomaAs = prompt("¿Desde cuando presenta " + checkbox.value +"?");
        semiologia=prompt("Favor de completar con el análisis semiológico de " +checkbox.value)
      }
      sintomaAs = "";
      if(padAct==""){
        padAct=checkbox.value +" " +sintomaAs+ ", " +semiologia
      }else{
        padAct=padAct+". "+checkbox.value +" "+sintomaAs+ ", " +semiologia
      }
    }
  sintomaAs="";
  semiologia="";
  });
  document.getElementById("txtInterrogatorio").innerHTML=padAct
}
function exploraSig(){
  let TAS="",TAD="",SatO2;
  let txttemperatura="";
  let txtpulso="";
  let txtrespira="";
  let IMCEnf="";
  let GSPac="";
  let Ox="";
  let signoV=0;
  signoV=document.getElementById("tempPac").value;
  signoV=parseFloat(signoV);
  if(signoV>0&&signoV!=NaN){
    if(signoV>=35.8||signoV<=37.2){
      if(signoV<=38&&signoV>37.2){
        txttemperatura="febricula";
      }else if(signoV>=38){
        txttemperatura="Fiebre";
      }else if(signoV<35.8&&signo>=33){
        txttemperatura="Hipotermia leve";
      }else if(signoV<33){
        txttemperatura="Hipotermia grave";
      }else{
        txttemperatura="normal"
      }
      if(sigVita==""){
        sigVita="Temperatura de "+signoV +"°C -"+ txttemperatura+"-";
      }else{
        sigVita="Temperatura de "+signoV +"°C, "+ txttemperatura;
      }
    }
  }else{
    sigVita="Temperatura no reportada"
  }
  signoV=0
  signoV =document.getElementById("fCPac").value;
  signoV = parseFloat(signoV);
  if(signoV>54||signoV<100){
    if(signoV<=54&&signoV>45){
      txtpulso="bradicardia moderada de "+ signoV +" x \'";
    }else if(signoV<=45){
      txtpulso="bradicardia severa de "+ signoV +" x \'";
    }else if(signoV>=100){
      txtpulso="taquicardia de "+ signoV +" x \'";
    }else{
      txtpulso="F.C.normal";
    }
    if(sigVita==""){
      sigVita=txtpulso;
    }else{
      sigVita=sigVita +", "+ txtpulso;
    }
  }
  signoV=0
  signoV =document.getElementById("fRPac").value;
  signoV = parseFloat(signoV);
  if(signoV<20||signoV>10){
    if(signoV<=10){
      txtrespira="bradipnea";
    }else if(signoV>=22){
      txtrespira="taquipnea"
    }else{
      txtrespira="F.R. normal";
    }
    if(sigVita==""){
      sigVita=txtrespira +" de "+signoV+" x \'";
    }else{
      sigVita=sigVita +", con "+ txtrespira +" de "+signoV+" x \'";
    }
  }
  signoV=0
  signoV =document.getElementById("tA1Pac").value;
  signoV = parseFloat(signoV);
  T1=parseInt(signoV)
  if(signoV<150||signoV>90){
    if(signoV<=90){
      TAS="hipotensión arterial sistólica";
    }else if(signoV>=150){
      TAS="hipertensión arterial sistólica"
    }else{
      TAS="T.A. sistólica normal ";
    }
    if(sigVita==""){
      sigVita=TAS+" ";
    }else{
      sigVita=sigVita +", con "+ TAS;
    }
  }
  signoV=0
  signoV =document.getElementById("tA2Pac").value;
  signoV = parseFloat(signoV);
  if(signoV<90||signoV>50){
    if(signoV<=50){
      TAD="hipotensión arterial diastólica";
    }else if(signoV>=90){
      TAD="hipertensión arterial diastólica"
    }else{
      TAD="T.A. diastólica normal";
    }
    if(sigVita==""){
      sigVita=TAD;
    }else{
      sigVita=sigVita +", con "+ TAD;
    }
  }
  if(T1>0&&signoV>0){
  let TADif=T1-signoV;
  if(TADif<30){
    sigVita=sigVita+" con T.A. diferencial baja de "+TADif;
  }else if(TADif>=61){
    sigVita=sigVita+" con T.A. diferencial elevada de "+TADif;
  }
  }
  
  if(T1>150&&signoV>88){
    sigVita=sigVita +" Hipertensión arterial sistémica"
  }
  signoV=0
  signoV =document.getElementById("satO2").value;
  if(signoV>0||signoV==NaN){
    signoV = parseFloat(signoV);
    if(signoV<=85){
      Ox="hipoxemia";
    }else if(signoV>85){
      Ox="Oximetria normal";
    }
    if(sigVita==""){
      sigVita=Ox+" de "+signoV+"% de saturación"
    }else{
    sigVita=sigVita +", con "+Ox+" de "+signoV+"% de saturación"
    }
  }else{
    sigVita=sigVita +". Oximetria no reportada"
  }
  signoV=0
  signoV =document.getElementById("pesPac").value;
  talla =document.getElementById("estPac").value;
  signoV = parseFloat(signoV);
  talla=parseFloat(talla)
  if(talla>0&&signoV>0){
    let calc=signoV/(talla*talla)
    calc=calc.toFixed(2);
    if(calc<16.5){
        IMCEnf="IMC: "+ calc+ ", " + "(Desnutrición)";
    }else if(calc>=16.5&&calc<18){
        IMCEnf="IMC: "+ calc+ ", " + "(Posible desnutrición)";
      }else if(calc>18&&calc<=25){
        IMCEnf="IMC: "+ calc+ ", " + " en peso normal";
      }else if(calc>25){
        IMCEnf="IMC: "+ calc+ ", " + "(Sobrepeso)";
      }else if(calc>=30){
        IMCEnf="IMC: "+ calc+ ", " + "(Obesidad)";
      }else if(calc>=40){
        IMCEnf="IMC: "+ calc+ ", " + "(Obesidad mórbida)";
      }
        if(sigVita==""){
          sigVita=IMCEnf;
      }else{
        sigVita=sigVita +", "+ IMCEnf;
      }
    }else{
      sigVita=sigVita+", sin datos para calculo de IMC "
    }
  txtSiViP=document.getElementById("txtExploracion").value
  if(sigVita!=""){
    if(txtSiViP!=""){
      document.getElementById("txtExploracion").innerHTML=txtSiViP +". "+sigVita;
      document.getElementById("btnSigVit").style.display="none"
    }else{
       document.getElementById("txtExploracion").innerHTML= sigVita;
    }
  }
}
function exploraPac(){
  let signoAs=""
  let formulario = document.getElementById("Exploración");  
  let checkboxes = formulario.querySelectorAll(
  'input[type="checkbox"][name="exploracion"]'
  );
  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      while (signoAs == "") {
        signoAs = prompt("¿En que consiste el signo de " + checkbox.value +"?");
      }

      if(exFis==""){
        exFis=checkbox.value +" " +signoAs
      }else{
        exFis=exFis+ "." +checkbox.value +" "+signoAs
      }
      signoAs = "";
    }
    
  });
  if(exFis!=""){
     if(document.getElementById("txtExploracion").value==""){
      document.getElementById("txtExploracion").innerHTML=exFis;
    }else{
        document.getElementById("txtExploracion").innerHTML= document.getElementById("txtExploracion").value +". "+exFis;
        document.getElementById("btnExploracion").style.display="none";
        document.getElementById("btnSigVit").style.display="none"
    }
  }
}

//Introudcción de datos de laboratorio
numInc = 0;
function valoraLab(){
  let menos = "";
  let contraindica=""
  let hemoglobina = parseFloat(document.getElementById("Hb").value);
  let hematocrito = parseFloat(document.getElementById("htcto").value);
  if(hemoglobina>1&&hematocrito>10){
    if(hemoglobina < 10.5&&hemoglobina>=8){
      menos=" anemia moderada"
    }else if(hemoglobina<8&&hemoglobina>=6){
      menos =" anemia importante"
    }else if(anemia<6){
      menos=" anemia severa"
    }
    if(hemoglobina >19){
      menos="posible poliglobulia"
    }
    if (dxlab=="") {
      dxlab = "El estudio de laboratorio reporta " + menos + ", con hemoglobina de "+ hemoglobina + " y hematocrito de "+ hematocrito;
    } else {
      dxlab = dxlab + ", " + menos;
    } 
  }else{
    contraindica ="Sin cifras de hemoglobina nose recomienda cirugía"
  }
  let leucocitos=0;
  let leucocitosis ="";
  leucocitos=document.getElementById("Leuc").value;
    leucocitos=parseInt(leucocitos);
  if(leucocitos>10){
    if(leucocitos<3000){
      leucocitosis="Leucopenia con " + leucocitos + " leucocitos";
    }else if (leucocitos>10500&&leucocitos<14000){
      leucocitosis="Leucocitosis moderada, con " + leucocitos + " leucocitos "+ ", posible infección a investigar"
    }else if(leucocitos>=14000&& leucocitos<16000){
      leucocitosis="Reacción leucemoide, con " + leucocitos + " leucocitos "+ ", investigar causa";
    }else if(leucocitos>=16000){
      leucocitosis="Descaratar síndrome mieloproliferativo, con " + leucocitos + " leucocitos "+ ","
    }
    if (dxlab=="") {
      dxlab = "El estudio de laboratorio reporta " + leucocitosis;
    } else {
      dxlab = dxlab + ", " + leucocitosis;
    } 
  }else{
    if(contraindica==""){
      contraindica ="Sin cifras de leucocitos no se recomienda cirugía"
    }else{
      contraindica = contraindica+" y la falta de leucocitos, sugiere ausencia de estudio de biometria hemática"
    }
  }
  let plaquetas=0;
  trombocitopenia="";
  plaquetas=document.getElementById("plaq").value;
  plaquetas=parseInt(plaquetas);
  if(plaquetas>10){
    if(plaquetas<=50000){
      trombocitopenia="Trombocitopenia severa, contraindica cirugia, solicitar urgentemente y trasfundir; concentrado de plasma plaquetas"
    }else if (plaquetas>50000&&plaquetas<120000){
      trombocitopenia="Trombocitopenia importante, diferir cirugía hasta controlar cifras, posible necesidad de hemotransfusión, iniciar corticoterapia "
    }else if(plaquetas<=300000){
     trombocitopenia="Trombocitosis, posiblemente secundaria a sangrado o tratamiento para la";
    }else if(plaquetas>=400000){
      trombocitopenia="Trombocitosis. descartar causas"
    }
     if (dxlab=="") {
      dxlab = "El estudio de laboratorio reporta " + trombocitopenia;
    } else {
      dxlab = dxlab + ", " + trombocitopenia;
    } 
  }
  let DxHemato=";"
  if(hemoglobina<9&&plaquetas<70000){
    DxHemato="Posible síndrome mielodisplásico"
  }
  if(hemoglobina<9&&leucocitos<3000&&plaquetas<100000){
    if(DxHemato==""){
      DxHemato="--Posible aplasia de médula ósea--"
    }else{
      DxHemato=DxHemato +",  posible aplasia de médula ósea--"
    }
  }
  if (DxHemato!=""){
    if (dxlab=="") {
      dxlab="El estudio sugiere " + DxHemato;
    }else{
      dxlab=dxlab+". "+DxHemato;
    }
  }
  Glucosa=0;
  Glicemia="";
  Glucosa=document.getElementById("Gluc").value;
  Glucosa=parseInt(Glucosa);
  if(Glucosa>5||Glucosa==""){
    if(Glucosa<85){
      Glicemia ="Hipoglucemia, reponga glucosa por V.IV."
    }else if(Glucosa>=112&&Glucosa<130){
      Glicemia="Hiperglucemia moderada, solo vigilar cifras, antes de cirugía"
    }else if(Glucosa>=130){
      Glicemia="Hiperglicemia importante, disminuya cifras con insulina simple, sin olvidar vigilar cifras de potasio"
    }
    if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + Glicemia;
    }else{
      dxlab=dxlab+ ", "+Glicemia;
    }
  }
  vUrea=0
  Uremia="";
  vUrea=document.getElementById("Urea").value;
  vUrea=parseFloat(vUrea);
  if(vUrea>1){
    if (vUrea >= 60) {
     Uremia =
      ", la urea se encuentra en cifras elevadas, por lo que deberá descartarse: insuficiencia renal, deshidratación ó enfermedad de Addison";
    } 
    if (vUrea <= 17.9) {
      Uremia =
      ", la urea se reporta en cifras bajas que podría significar: acromegália o en los casos femeninos: embarazo ";
    } else if (vUrea == "" || vUrea == null) {
      Uremia =
        ", no reporta la determinación de la urea sérica, la cual se debería solicitar";
    }
    if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + Uremia;
    }else{
      dxlab=dxlab+ ",  "+Uremia;
    }
  }
  let vCreat = parseFloat(document.getElementById("creat").value);
  vCreat=parseFloat(vCreat);
  let textCreat = "";
  if(vCreat>0.1){
    if(vCreat<0.5){
      textCreat=" Los valores bajos de creatinina, pueden indicar enfermedades en los músculos como distrofia muscular,enfermedades hepáticas y embarazo"
    }
    if (vCreat>=1.5) {
      textCreat =
      "¡Los valores de la creatinina están moderadamente altos, recomendamos investigar la causa!";
    } else if (vCreat >= 2.01) {
      textCreat =
      "¡Los valores de la creatinina están muy altos, recomendamos investigar la causa!, antes de cirugía y valorar dialisis peritoneal";
  }   else if (vCreat == "" || vCreat == null) {
      textCreat =
      "no se reporta el valor de la creatinina, ¡se recomienda recabarlo!";
    }
    if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + textCreat;
    }else{
      dxlab=dxlab+ ",  "+textCreat;
    }
  }
  let pT = parseInt(document.getElementById("protP").value);
  pT=parseFloat(pT);
  let TextProtP = "";
  if(pT>1){
    if (pT >= 8.7) {
      TextProtP =
      "dada esta elevación de las proteinas plasmáticas, deberá descartar un estado inflamatorio, o mielodisplásico";
    }
    if (pT <= 6) {
      TextProtP =
      "dada la disminución de las cifras de proteinas plasmáticas en sangre se puede suponer un estado de desnutrición que puede contraindicar la cirugía";
    }
    if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + TextProtP;
    }else{
      dxlab=dxlab+ ", "+TextProtP;
    }
  }
  let vAlb = parseFloat(document.getElementById("albP").value);
  vAlb=parseFloat(vAlb);
  let textAlb = "";
  if(vAlb>.1){
    if (vAlb >= 5.5) {
      textAlb =
      "La albúmina plasmática se encuentra elevada, debería descaratr deshidratación ";
    } 
    if (vAlb <= 3.39 && vAlb >= 3) {
      textAlb =
      "Las cifra de albúmina están moderadamente bajas, deberá investigar la situación nutricional de su paciente";
    } else if (vAlb < 3) {
      textAlb =
      "Las cifras de albúmina son muy bajas, podría haber problemas de cicatrización en el posoperatorio, no se recomienda la realización de una cirugía en estas condiciones";
    }
    if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + textAlb;
    }else{
      dxlab=dxlab+ ", "+textAlb;
    }
  }
  let tdensUr = "";
  let vdensUr = parseInt(document.getElementById("densUr").value);
  vdensUr=parseFloat(vdensUr);
  if(vdensUr>1){
    if (vdensUr >= 1030.3) {
      tdensUr = " es posible que las glándulas suprarrenales, no produzcan suficientes hormonas (como en la enfermedad de Addison), Glucosa en la orina, Insuficiencia cardíaca, Nivel alto de sodio en la sangre, Pérdida de líquidos corporales (deshidratación), Estrechamiento de la arteria renal (estenosis de la arteria renal), Shock, Azúcar, o glucosa, en la orina, Síndrome de secreción inadecuada de hormona antidiurética (SIADH)";
    }
    if (vdensUr <= 1004.9) {
      tdensUr =
      " hay daño a las células tubulares del riñón (necrosis tubular renal), Diabetes insípida, tomar demasiado líquido, Insuficiencia renal, Nivel bajo de sodio en la sangre, Infección renal grave (pielonefritis)";
    }
    if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + tdensUr;
    }else{
      dxlab=dxlab+ ",  "+tdensUr;
    }
  }
  let tprotUr = "";
  let vprotUr = parseInt(document.getElementById("protUr").value);
  vprotUr=parseInt(vprotUr);
    if(vprotUr>1){
      if (vprotUr >= 1) {
        tprotUr =
        " se deberá descartar la posibilidad de insuficiencia renal, patología cardiovascular, insuficiencia cardíaca o accidente cerebrovascular";
      }
      if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + tprotUr;
      }else{
      dxlab=dxlab+ ", Con "+tprotsUr;
    }
  }
  alert(dxlab)
  let tleucosUr = "";
  let vleucoUr = document.getElementById("LeucUr").value;
  vleucosUr=parseInt(vleucoUr);
  if(vleucoUr>1){
    if (vleucosUr >= 6) {
      tleucosUr = " deberá descartarse una infección de vías urinarias y/o litiasis renal";
    }
    if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + tleucosUr;
      }else{
      dxlab=dxlab+ ", Con "+tleucosUr;
    }
  }
  var ttiempP = "";
  var vtiempP = parseFloat(document.getElementById("TP").value);
  vtiempP=parseFloat(vtiempP)
  if(vtiempP<1){
    if (vtiempP >= 13.5) {
      ttiempP =
      "es posible que exista una deficiencia de protrombina, debería buscar alteraciones de su producción hepática o deficiencia de vitámina K, mientras recomendamos la aplicación de vitámina K Intravenosa";
    } else if (vtiempP <= 10) {
      ttiempP =
      "se presenta un estado de hipercoagulabilidad que podría provocar trombosis en el posoperatorio";
    } 
     if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + ttiempP;
      }else{
      dxlab=dxlab+ ", Con "+ttiempP;
    }
  }
  let ttiempPT = "";
  let vtiempPT = parseFloat(document.getElementById("TPT"));
  vtiempPT=parseFloat(vtiempPT)
  if(vtiempPT>1){
    if (vtiempPT >= 34.5) {
      ttiempPT =
      "existe un trastorno hemorragíparo que podría complicar la cirugía tanto en el trans como en el posoperatorio";
    } else if (vtiempPT <= 24.5) {
      ttiempPT =
      "existe un trastorno hemorragíparo que podría provocar problemas trombóticos";
    }
     if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + ttiempPT;
      }else{
      dxlab=dxlab+ ", Con "+ttiempPT;
    }
  }

  let tIndR = "";
  let vIndR = parseFloat(document.getElementById("INR").value);
  vIndR=parseFloat(vIndR);
  if(vIndR>0){
    if (vIndR >= 1.1) {
      tIndR =
      "el INR se encuentra alto, lo que significa que la sangre coagula más lentamente que lo deseado, pudiendo provocar samgrado durante la cirugía";
    }
    if(dxlab==""){
      dxlab= "El estudio de laboratorio reporta " + tIndR;
      }else{
      dxlab=dxlab+ ", Con "+tIndR;
    }
  }
  document.getElementById("AnalisisDx").innerHTML=dxlab;
}
function valoraRX(){
  variedad="";
  tipoPat=""
  let formulario = document.getElementById("ventilacion");
  let checkboxes = formulario.querySelectorAll(
    'input[type="checkbox"][name="RxTx"]'
  );
  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
     {
        while (variedad == "") {
          variedad = prompt(
          "¿Que tipo o variedad de " +
            checkbox.value +
            " es la encontrada ?"
          );
          tipoPat = prompt(
          "¿Que pulmón se encuentra afectado por  " +
            checkbox.value +
            " clasificados como " +
            variedad +
            "?"
          );
        }
      }
      if(AnalisisRX==""){
        AnalisisRX ="Con patología pulmonar definida como " +checkbox.value + " "+variedad+" "+tipoPat;
      }else{
        AnalisisRX=checkbox.value +" "+AnalisisRX+ " "+ variedad + " " + tipoPat; 
      }
      alert(AnalisisRX)
    }
    variedad="";
    tipoPat=";"
    if (antecedentes != "") {
      document.getElementById("TeleTx").innerHTML = AnalisisRX;
    } else {
      document.getElementById("TeleTx").innerHTML =
      "No se encontro teleradiografia de tórax";
    }
    document.getElementById("btnRX").style.display="none";
    riesgoResp=AnalisisRX
  }); 
}
function valoraECG(){
  variedad="";
  tipoPat=""
  AnalisisRX="";
  let formulario = document.getElementById("Cardio");
  let checkboxes = formulario.querySelectorAll(
    'input[type="checkbox"][name="ECG"]'
  );
  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      while (variedad == "") {
        variedad = checkbox.value;
      }
      if(AnalisisRX==""){
        AnalisisRX ="Con patología electrocardiológica definida como " +checkbox.value; 
      }else{
        AnalisisRX=AnalisisRX+ ", " +checkbox.value; 
      }
    }
  });
  document.getElementById("txtECG").innerHTML=AnalisisRX;
  document.getElementById("btnECG").style.display="none";
  variedad="";
  tipoPat=";"
}

function Reportaje1(){
    document.getElementById("btnAntFam").style.display="none";
    document.getElementById("btnEduca").style.display="none";
    document.getElementById("btnLaboral").style.display="none";
    document.getElementById("btnInterrogatorio").style.display="none";
    document.getElementById("btnSigVit").style.display="none";
    document.getElementById("btnExploracion").style.display="none";
    document.getElementById("btnvaloraECG").style.display="none";
    document.getElementById("btnLab").style.display="none";
    document.getElementById("btnRX").style.display="none";
    document.getElementById("btnImprime").style.display="none"
  Imprime()
}
function PoneCab2(){
  document.getElementById("titulo").innerHTML=ESP;
  document.getElementById("fechDoc").innerHTML="Fecha de interconsulta "+fecha3;
  document.getElementById("nomp").innerHTML="Nombre del paciente " +nomPac + " de sexo " + sexoP + " de " + edadPac + " años de edad";
  document.getElementById("fechNacP").innerHTML="Fecha de nacimiento: "+fNacim;
  document.getElementById("nomMed").innerHTML=NOMBMED
  document.getElementById("domicilio1").innerHTML=DOMICILIO+ "<br> Teléfono(s) " + TELEFONOS
}
function calcIMC(){
  Tam = document.getElementById("estat").value;
  pesoP= document.getElementById("peso").value;
  añosC=localStorage.getItem("Edad");
 if (Tam >= 0.31 && añosC > 0 && pesoP >= 2) { 
    let est2 = Tam * Tam;
    IndMC = pesoP / est2;
    let PMin=20*est2;
    let PMax=25*est2;
    let DifP=0;
    if (IndMC >= 20 && IndMC <= 25) {
      dxImc = "IMC, de " + IndMC.toFixed(2) +" normal";
    } else if (IndMC < 20 && IndMC >= 18) {
      DifP=PMin-pesoP;
      dxIMC = "IMC bajo, de " + IndMC.toFixed(2) +"  con un deficit de "+DifP.toFixed(2)+" g";
    } else if (IndMC < 18) {
       DifP=PMin-pesoP;
      dxIMC = "IMC, de " + IndMC.toFixed(2) +"  muy bajo sugiere desnutrición, con un deficit de "+DifP.toFixed(2)+" g";
    }
    if (IndMC > 25 && IndMC <= 30) {
      DifPdxIMC=pesoP-PMax;
      dxIMC = "IMC alto, de " + IndMC.toFixed(2) +" sugiere sobrepeso, por tener "+ DifP.toFixed(2)+" g de más"
    } else if (IndMC > 30) {
      DifP=pesoP-PMax;
      dxIMC = "IMC, de " + IndMC.toFixed(2) +" muy alto sugiere obesidad, por tener "+ DifP.toFixed(2)+" g de más"
    } 
  }
  calcNecCal()
}

function calcNecCal(){
    calori=0.00;
    sx=localStorage.getItem("SexoPac");
    est1 = document.getElementById("estat").value;
    pesoP= document.getElementById("peso").value;
    ed=localStorage.getItem("Edad");
    if (sx == "Masculino") {
      XP=13.75*pesoP;
      XE=5*est1;
      XA=6.78*ed;
      calori = (66.5+XP+XE)-XA;
    }
    alert(XP+" "+XE+" "+ XA+" "+calori)
    if (sx=="Femenino"){   
      XP=9.6+pesoP;
      XE=1.85*est1;
      XA=4.68*ed;   
      calori = (655+ XP+XE)-XA;
    }
    calculoCal =
      "De acuerdo con Harrison,las necesidades calóricas basales, de esta persona para mantener situación actual es: " +
      calori.toFixed(2) +
      " Kcal diarias, se deberan agregar 300 KCal por sedentarismo y cálorias dependientes de actividad física"; 
    dxIMC = dxIMC + ". "+ calculoCal
    alert ("Conclución:\n"+dxIMC)
}
function calcSupCorp(){
 alert("Hola")
  sx=localStorage.getItem("SexoPac");
  est1 = document.getElementById("estat").value;
  pesoP= document.getElementById("peso").value;
  calSup=0;
  calSup2="";
  est1=Tam*100;
  calSup = Math.sqrt((pesoP * est1) / 3600);
  calSup2 = "La superficie corporal es de " + calSup.toFixed(2)+ " cm cuadrados";
  alert(calSup2)
}
function altDeP(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/LaP.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function intervalos(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/intervalos.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function Ritmos(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/RitECG.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function frecCarECG(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/FrecuenciaCardiaca.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function RRitmico(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/RitmosSinusales.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function ArritmiaCar(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ArritmiasCar.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function ejeEDeP(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/EjedeP.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function morfologiaOP(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/morfologiaP.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function estimQRS(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/elQRS2.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function ritmoCar(){
  let RR=document.getElementById("numFrecuencia").value;
  FrecCard=60/(RR*.04)
  Rit=document.querySelector('input[name="ritmo"]:checked')?.value||'No seleccionado';
  sigP=document.querySelector('input[name="signoP"]:checked')?.value||'No seleccionado';
  morfP=document.querySelector('input[name="morfologiaP"]:checked')?.value||'No seleccionado';
  let vPR=document.getElementById("numPR").value;
  PR=vPR*.04;
  let vQRS=document.getElementById("numQRS").value;
  QRS=vQRS*.04;
  altP=document.getElementById("numAP").value;
  anchP=document.getElementById("numDP").value;
  anchP=anchP*.04
  tipoR=prompt("Defina cual es el tipo de ritmo de base, presentado(sinusal, nodal, ventricular, idioventricula etc.")
  Ritm=tipoR;
  if(Rit=="Irregular"){
    tipoR=prompt("Defina el tipo de ritmo irregular(Puede ser sinusal, nodal, flutter, etc)")
    tipo="Ritm, "+tipoR;
  }
  tipoR=Rit +" "+tipoR
  if(morfP=="Alterada"){
    tipoAlt = prompt("¿Que tipo de alteración presenta?(Podria ser P mitral o alta y acuminada),¡por favor describala!")
    tipoAlt="P anormal por "+tipoAlt
  }else{
    tipoAlt=" de aspecto normal"
  }
  if(numAP>1.5){
    tipoAlt=tipoAl+" Con P de mayor voltaje"
  }
  if(anchP>.04){
    tipoAl=tipoAlt+", ancha"
  }
  document.getElementById("lblFrec").innerHTML=Math.round(FrecCard);
  document.getElementById("lblRitmo").innerHTML=tipoR;
  document.getElementById("lblPR").innerHTML=PR
  document.getElementById("lblMorf").innerHTML=tipoAlt;

  alert(PR)
  alert(QRS)
}
window.addEventListener("load", iniciar);
