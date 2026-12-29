const nombMed="Dr. José Juan Castañeda Vivar";
const Ced="Cédula profesional 841115  &emsp;&emsp;A.P.O. 657  &emsp;&emsp;C.M.G.O. 3024  &emsp;&emsp; A.E.S.S.A. 29845"
var tamCed=500-(Ced.length);
const Esp="Ginecología y Obstetricia"
var tamEsp=500-(Esp.length*2.85);
const Colegio="Universidad Nacional Autonóma de México y la especialidad en C.M. Hospital la Raza IMSS"
var tamCol=500-(Colegio.length*2.85);
var tamNom=445-(nombMed.length *2.8);

var fecha2="";

var fechaAc =document.getElementById("fecha");
fecha2 = new Date;
fecha2=fecha2.toString()
fecha2 =fecha2.substring(0,24);
fecha2="Fecha de prescripción " + fecha2;
tamFA=1000-(fecha2.length *8);
var nomPac="";
while(nomPac==""){
  nomPac = prompt("¿Cual es el nombre del paciente? ");
}
var tamN=(nomPac.lenght);
const domicilio="Calle Real de los Reyes No 213 &emsp;&emsp;Col. Pueblo de los Reyes, Alcaldía Coyoacán C.P. 04330 Cd.México"
const telefonos ="55-3232-8417 &emsp;&emsp; 55-5616-1486"
tamDom=(domicilio.length* 2.45 );
tamTel=500-(telefonos.length* 4.6);
var casInt=""
function cargaDatos(){
  casInt =document.getElementById("nomMed");
  casInt.style.marginLeft=tamNom + "px";
  casInt.innerHTML=nombMed;
  casInt=document.getElementById("datosMed");
  casInt.style.textalign="center";
  casInt.innerHTML=Ced;
  casInt=document.getElementById("especialidad");
  casInt.style.textalign="center";
  casInt.innerHTML=Esp;
  casInt=document.getElementById("escuela");
  casInt.style.textalign="center";
  casInt.innerHTML=Colegio;
  casInt=document.getElementById("fecha");
  casInt.innerHTML=fecha2;
  casInt.style.textalign="center";
  
  casInt=document.getElementById("domicilio1");
  casInt.style.marginLeft=tamDom +"px";
  casInt.innerHTML=domicilio;
  casInt=document.getElementById("telefonoD");
  casInt.style.textalign="center"
  casInt.innerHTML=telefonos;
  casInt=document.getElementById("nomP");
  casInt.innerHTML= "Nombre del paciente. " + nomPac;
  casInt.style.textalign="center";
  casInt=document.getElementById("prescripcion")
  casInt.style.textalign="center";

  casInt.style.marginLeft=77 +"px";
}



