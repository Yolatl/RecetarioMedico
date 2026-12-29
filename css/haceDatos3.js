const nombMed="Dr. Miguel Angel Valadez Mendoza";
const Ced="Cédula profesional 0225729  &emsp;&emsp; A.E.S.S.A. 37558"
const Esp="Médicina interna y Cuidados intensivos"
const Colegio="Universidad Nacional Autonóma de México y la especialidad en C.M. Hospital 20 de Noviembre"
const domicilio="Hacienda de Mimiahuapan Ote 58, Colonia Floresta Coyoacan, alcaldía Tlalpan. C.P: 14310 Cd.México"
const telefonos ="55-5451-3395  55-5684-7143 &emsp;email miguelangelvaladez46@gmail.com"
var aNac
var mNac
var dNac
var aAct
var mAct
var dAct
var feNac="";
var fecha2="";
var edadPac;
var difDias;
var difMes;
var fechaAc =document.getElementById("fecha");
fecha2 = new Date;
fecha1=fecha2;
fecha2=fecha2.toString()
fecha2 =fecha2.substring(0,24);
var fecha1 =fecha2.substring(8,24)
var disem =fecha2.substring(0,3);
var maño=fecha2.substring(4 ,7);
if(disem=="Mon"){
  disem="Lunes";
}
if(disem=="Tue"){
  disem="Martes";
}
if(disem=="Wed"){
  disem="Miercoles";
}
if(disem=="Thu"){
  disem="Jueves";
}
if(disem=="Fri"){
  disem="Viernes";
}
if(disem=="Sat"){
  disem="Sabado";
}
if(disem=="Sun"){
  disem="Domingo";
}
if(maño=="Jan"){
  maño="Enero";
}
if(maño=="Feb"){
  maño="Febrero"
}
if(maño=="Mar"){
  maño="Marzo"
}
if(maño=="Apr"){
  maño="Abril";
}
if(maño=="May"){
  maño="Mayo"
}
if(maño=="Jun"){
  maño="Junio"
}
if(maño=="Jul"){
  maño="Julio"
}
if(maño=="Aug"){
  maño="Agosto";
}
if(maño=="Sep"){
  maño="Septiembre"
}
if(maño=="Oct"){
  maño="Octubre"
}
if(maño=="nov"){
  maño="Noviembre"
}
if(maño=="Dec"){
  maño="Diciembre";
}
fecha1=disem +"-"+ maño + "/"+fecha1
fecha2="Fecha de prescripción: " + fecha1;
tamFA=1000-(fecha2.length *8);
var nomPac="";
while(nomPac==""){
  nomPac = prompt("¿Cual es el nombre del paciente? ");
  if(nomPac==null){
    nomPac="";
  }
  if(nomPac.match(/\d/)){
    alert("No debe contener números, ¡solo texto!")
    nomPac=""
  }
}
var hoy= new Date();
aAct=hoy.getFullYear();
mAct=hoy.getMonth();
dAct=hoy.getDate()
while(feNac==""){
  aNac=prompt("¿Cual fue el año de nacimiento de " + nomPac + " con 4 digitos?");
  mNac=prompt("¿Cual fue el (número del) mes de nacimiento de " + nomPac + "?");
  dNac= prompt("¿ Cual es el (número de) día del mes de nacimiento de " + nomPac + " ?");
  if(isNaN(aNac)&&isNaN(mNac)&&isNaN(dNac)&&dNac!=""||aNac<=aAct||aNac!=""||mNac!=""||mNac<=132|dNac<=31){
    feNac=dNac+"/"+mNac+"/"+aNac
  }else{
    feNac="";
  }
}
var difMes;
if (mAct<=mNac){
  difMes=12-mNac
  if(dNac>dAct){
    difDias = dAct-dNac;
    difMes =11-mNac;
  }else{
    mNac=mNac-1
    difDias =dAct +dNac
  }
  edadPac=aAct-aNac-1 + " años." +(difMes +mAct +1 + " meses");
}else{
  edadPac=aAct-aNac  + " años." +(difMes-mAct +1 + " meses");
}
var casInt="";
function cargaDatos(){
  casInt=document.getElementById("nomMed");
  alert("hola")
  casInt.innerHTML=nombMed;
  alert(mNac)
  casInt=document.getElementById("datosMed");
  casInt.style.textAlign="center";
  casInt.innerHTML=Ced;
  casInt=document.getElementById("especialidad");
  casInt.style.textAlign="center";
  casInt.innerHTML=Esp;
  casInt=document.getElementById("escuela");
  casInt.style.textAlign="center";
  casInt.innerHTML=Colegio;
  casInt=document.getElementById("fecha");
  casInt.innerHTML=fecha2;
  casInt.style.textalign="center"; 
  casInt=document.getElementById("domicilio1");
  casInt.style.textAlign="center";
  casInt.innerHTML=domicilio+ "&emsp;&emsp;Teléfonos "+ telefonos;
  casInt=document.getElementById("nomP");
  casInt.style.marginLeft="115px"
  casInt.innerHTML= "Nombre del paciente. " + nomPac + " de " + edadPac;
  casInt.style.textalign="center";
  alert(feNac)
  casInt=document.getElementById("fechNacP");
  casInt.style.textAlign="center"
  casInt.innerHTML=feNac;  
}
window.addEventListener("load", cargaDatos);


