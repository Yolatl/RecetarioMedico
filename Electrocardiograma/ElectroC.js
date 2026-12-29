let Rit=null;
let sigP=null;
let morfP=null
let FrecCard=0;
let Ritmicidad="";
let altP=0;
let anchP=0;
let PRecg=0;
let QRSecg=0
let tipoR="";
let tipoAlt="";
let Ritm="";
let Ritmico="";
let Arritmia="";
let EstAuricular="";

function iniciarECG() {
  imgCanvas1();
  imgQRS();
  imgQT();
  imgCanvas5();
  //Ritmico=confirm("¿ Los complejos QRS, se encuentran ritmicos?")
}

function continuacion(){
    document.getElementById("btnVerificar").style.visibility="visible"
}
function SelRit(){
  const seleccionada=document.querySelector('input[name="respuesta"]:checked')
  if(seleccionada.value =="si"){
    Ritmico=true;
    window.location.href="#destino1"
    tipRit()
  }else if(seleccionada.value =="no"){
    Ritmico=false;
    window.location.href="#destino1"
    tipRit()
  }
} 
function tipRit(){
  if(Ritmico===true){
    trazoNormal();
    document.getElementById("Rit1").style.visibility="visible";
    document.getElementById("Rit2").style.marginTop="-25px";
    document.getElementById("Rit2").style.visibility="visible";
    document.getElementById("Rit3").style.visibility="visible";
    document.getElementById("Rit4").style.marginTop="-45px";
    document.getElementById("Rit4").style.visibility="visible";
    document.getElementById("Rit5").style.marginTop="-55px";
    document.getElementById("Rit5").style.visibility="visible";
    document.getElementById("Rit6").style.visibility="visible";
    document.getElementById("txtConcP").style.marginTop="-250px"
    document.getElementById("btnRitmic").style.visibily="visible";
    document.getElementById("btnRitmic").style.marginTop="-100px";
    document.getElementById("Arrit1").style.visibility="hidden"
    document.getElementById("Arrit2").style.visibility="hidden"
    document.getElementById("Arrit3").style.visibility="hidden";

  }
  else{
    arrCar();
    document.getElementById("Arrit1").style.visibility="visible"
    document .getElementById("Arrit2").style.marginTop="-80px";
    document.getElementById("Arrit2").style.visibility="visible";
    document .getElementById("Arrit3").style.marginTop="-90px";
    document.getElementById("Arrit3").style.visibility="hidden";
    document.getElementById("Rit1").style.visibility="hidden";
    document.getElementById("Rit2").style.visibility="hidden";
    document.getElementById("Rit3").style.visibility="hidden";
    document.getElementById("Rit4").style.visibility="hidden";
    document.getElementById("Rit5").style.visibility="hidden";
    document.getElementById("Rit6").style.visibility="hidden";
  }
}

function actAuricular(){
  if(Ritmico){
    EstAuricular="ECG Ritmico con: ";
    FrS=parseFloat(document.getElementById("numFrecuencia").value);
    if(FrS>0){
      FrecCard="Frecuencia cardíaca de "+ FrS*10 + " por minuto. ";
    }
    let ejP=document.getElementById("numEjeElP").value;
    if(ejP!="null"||ejP!=""){
      ejeEDeP="Con eje eléctrico de P a "+ejP+" grados. "
    }
    const seleccion=document.querySelector('input[name="morfDeP"]:checked');
      if(seleccion.value!=""){
        morfDeP="Con morfología de la P "+seleccion.value+". "
    }
    const aP=document.getElementById("numAP").value;
    if(aP>0){
      altDeP="Con una P de "+aP+" mV de intensidad"
    }
    const ancho=parseInt(document.getElementById("numDP").value);
    if(ancho>0){
      anchP=" y "+ancho*.04+" Seg de duración. "
    }
    const elPR=parseInt(document.getElementById("numPR").value);
    if(elPR>0){
      PRecg="Con  un PR de "+elPR*.04+ " segundos "
    }
    EstAuricular= EstAuricular+" "+FrecCard+ejeEDeP+morfDeP+altDeP+anchP+PRecg;
  }else{
    document.getElementById("Arrit3").style.visibility="hidden"
     EstAuricular="ECG arritmico por: ";
     const tipoR=document.querySelector('input[name="rdPS"]:checked');
     if(tipoR.value !=""){
      Arritmia=" Arritmia "+ tipoR.value +".";
     }
    FrS=parseFloat(document.getElementById("numFC").value);
    if(FrS>0){
      FrecCard="Frecuencia cardíaca de "+ FrS*10 + " por minuto. ";
    }
     EstAuricular=EstAuricular+Arritmia+FrecCard
     alert(EstAuricular)
  }
}
function arritmiaR(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ArritmiasConPRR.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
  document .getElementById("Arrit4").style.marginTop="-80px";
  document.getElementById("Arrit4").style.visibility="visible";
  document.getElementById("Arrit5").style.visibility="hidden";
}
function actAu(){
  let FC =document.getElementById("numFC").value
  FrecCard=FC*10;
  Arritmia = "Arritmia con frecuencia Ventricula media de "+FrecCard+" por minuto"
  Ritm=document.querySelector('input[name="acAu"]:checked')?.value||'No seleccionado';
  if(Ritm==='hay P'){
    document .getElementById("Arrit4").style.marginTop="-70px";
    document.getElementById("Arrit4").style.visibility="visible";
    document.getElementById("Arrit5").style.visibility="hidden";
    Arritmia = Arritmia + " con ondas P"
     ArrconP()
  }else if(Ritm==='no hay P'){
      document.getElementById("Arrit3").style.visibility="hidden";
      document .getElementById("Arrit5").style.marginTop="-70px";
      document.getElementById("Arrit5").style.visibility="visible";
          document.getElementById("Arrit4").style.visibility="hidden";
      ArritmiasSinP();
  }
}
function intPR(){
  let IntPR=document.querySelector('input[name="rdPQ"]:checked')?.value||'No seleccionado';
  if(IntPR==="PR constante"){
    ArrconP();
     document.getElementById("Rit4").style.visibility="visible"; 
     Arritmia=Arritmia + " con PR constante"
     document.getElementById("txtConcP").innerHTML=Arritmia;
  }else{
    Arritmia= Arritmia + " con PR variable"
    ArritmiaArr()
    document.getElementById("txtConcP").innerHTML=Arritmia;
  }
}
function tamPR(){
  let tamPR=document.getElementById("numPR").value;
  if(tamPR>0){
    PR=parseFloat(tamPR*.04);
    Arritmia = Arritmia + " de "+ PR+ " seg."
    document.getElementById("txtConcP").innerHTML=Arritmia;
    arrIrr()
  }
}
function fibAu(){
  let fa=document.querySelector('input[name="rdOnf"]:checked')?.value||'No seleccionado';
  if(fa==="no hay ondas f"){
     document.getElementById("Arrit6").style.visibility="visible";
  }else{
    Arritmia= Arritmia +" con ondas f por fibrilación auricular"
    document.getElementById("txtConcP").innerHTML=Arritmia;
  }
};
function fluAu(){
  let flu=document.querySelector('input[name="rdOnFl"]:checked')?.value||'No seleccionado';
  if(flu==="hay ondas F"){
    Arritmia = Arritmia + " con ondas F por flutter auricular"
    document.getElementById("txtConcP").innerHTML=Arritmia;
  }else{
    document.getElementById("txtConcP").innerHTML=Arritmia;
  }
}
function esSinusal(){
  Rit=document.querySelector(`input[name="rdPSsi"]:checked`)?.value||'No seleccionado';
  if(Rit==="sinusal"){
    document.getElementById("txtConcP").innerHTML="Ritmo sinusal";
    document.getElementById("Rit1").style.visibility="visible"
    frecCarECG();
  }
}
function noEsSinusal(){
  let tipoR
  Rit=document.querySelector('input[name="rdPSno"]:checked')?.value||'No seleccionado';
  if(Rit==="no sinusal"){
    let EsNodal=confirm("¿Se considera ritmo nodal?")
    if(EsNodal){
      Rit="Ritmo nodal"      
    }else{
      if(Rit!=="Ritmo nodal"){
        tipoR=prompt("Escriba el ritmo considerado por usted?")
        Rit="Ritmo "+tipoR
      }
    }
    document.getElementById("txtConcP").innerHTML=Rit
    document.getElementById("Rit1").style.visibility="visible"
    frecCarECG();
  }  
}
function calcFr(){
  fr=document.getElementById("numFrecuencia").value
  FrecCard=fr*.04;
  alert(FrecCard)
}
function trazoNormal(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ECGnormal.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function arrCar(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ArrGral.png";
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
  calcFC()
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
function ArritmiaS(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ArritmiaS.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function ArrconP(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ArritmiasS_conP.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function ArritmiasSinP(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ArritmiSinP.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
  document.getElementById("Arrit4").style.visibility="hidden";
  document.getElementById("Arrit5").style.visibility="visible";
}

function ArritmiaArr(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ArritmiasArritmicas.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
  arrIrr();
}
function fibFluAur(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/fibrilacion-flutterAu.png";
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
  var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/elQRS2.png";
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
  })
}
function BloqueoAV21(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/BloqueoAV2_M1.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  })
}
function BloqueoAV22(){
  var elemento = document.getElementById("canvas2");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/BloqueoAV2-2.png"
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  })
}
function Ritmos(){
  var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/RitmosDelECG.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  })
}
function RitmoId(){
  var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ritmoIdioventricular.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  })
}
function RitmoNod(){
  var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/RitmoNodal.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  })
}
function CritHVI(){
  var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/Sokolow.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  })
}
function arrIrr(){
  let arritmia=prompt("¡Defina el tipo de arritmia !")
  Arritmia = Arritmia + ", probable "+arritmia;
}
function calcFC(){
  var frecuencia
  var pulso = document.getElementById("numFC").value;
  document.getElementById("numFC").onmouseout= function(){
    if(pulso>0){
      frecuencia = pulso * 10; 
      document.getElementById("txtConcP").value = "Arritmia con frecuencia cardíaca de: " + frecuencia + " bpm"
      if(frecuencia>=30){
        document.getElementById("Arrit4").style.visibility="visible"; 
      }else{
        alert(pulso)// Asumiendo 6 cuadros grandes por segundo
      }
    }
  }
}
function ondasQ(){
   var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/OndasQ.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}

function deflexionI(){
  var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/deflexiónInt.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
} 
function imgQRS(){
  var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ElQRS.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  })
}
function ejeDeQRS(){
  var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/TrianguloDeEinthoven.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
} 
function ondasQ2(){
  var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/OndasQ2.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function ondasEmp(){
  var elemento = document.getElementById("canvas3");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/OndasEmpastadas.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function imgQT(){
  var elemento = document.getElementById("canvas4");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ElQT.jpg";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function imgCanvas5(){
  var elemento = document.getElementById("canvas5");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/LasExtrasistoles.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}
function imgCanvas1(){
  var elemento = document.getElementById("canvas1");
  var canvas = elemento.getContext("2d");
  var imagen = document.createElement("img");
  imagen.src = "../imagenesECG/ElECGenGral.png";
  imagen.addEventListener("load", function () {
    canvas.drawImage(imagen, 0, 10);
  });
}

window.addEventListener("load",iniciarECG)

