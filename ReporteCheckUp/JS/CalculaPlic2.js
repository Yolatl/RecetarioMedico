let sx = "";
let ed = "";
let añosC = 0;
let Tam = 0;
let pesoP = 0;
let calcSup = 0;
let CS=0;
let calcut2 = 0;
let calcu = 0;
let calculoCal = 0;
let IndMC = 0;
let est1 = 0;
let sumP = 0;
let MCA = 0;
let MCG = 0;
let S1 = 0;
let B1 = 0;
let denC = 0;
let DenC = 0;
let indMM = 0;
let ICA = 0;
let imc = 0;
let indMC = 0;
let dxIMC = "";
let dxMCG = "";
DC = 0;
seguir = document.getElementById("nomMed");
seguir.scrollIntoView({ behavior: "auto" });
function iniciar() {
  let hoy = new Date();
  let nomPac = "";
  dia = hoy.getDate();
  mes = hoy.getMonth() + 1;
  año = hoy.getFullYear();
  ahora = dia + "-" + mes + "-" + año;
  document.getElementById("fecha").innerHTML = "Fecha: " + ahora;

  while (nomPac == "") {
    nomPac = prompt("Escriba el nombre del paciente");
    if (nomPac != "") {
      document.getElementById("nomp").innerHTML = "Paciente: " + nomPac;
      alert(
        "Continue introduciendo los signos del paciente y la fecha de nacimiento, despues oprima el botón de continuación",
      );
      document.getElementById("LosSignos").style.visibility = "visible";
      seguir = document.getElementById("TAS");
      seguir.scrollIntoView({ behavior: "auto" });
    } else {
      alert("¡¡Escriba el nombre del paciente, para continuar!!");
    }
  }
}
function calculaPG() {
  let pP = parseInt(document.getElementById("Pectoral").value);
  let pA = parseInt(document.getElementById("Abdominal").value);
  let pCi = parseInt(document.getElementById("CrestIl").value);
  let pM = parseInt(document.getElementById("Muslo").value);
  let pT = parseInt(document.getElementById("Triceps").value);
  let cA1 = parseInt(document.getElementById("Cintura").value);
  sx = "";
  sumP = 0;
  MCG = 0;
  DC = 0;
  sx1 = document.getElementsByName("genS");
  let isChecked = false;
  for (let i = 0; i < sx1.length; i++) {
    if (sx1[i].checked) {
      isChecked = true;
      if (i == 0) {
        sx = "M";
      } else {
        sx = "F";
      }
      break;
    }
  }
  if (sx == "") {
    while (sx == "") {
      sx = prompt(
        "Favor de introducir el sexo(solo aceptará M o F)de su paciente",
      );
      if (sx != "M" && sx != "F") {
        sx = "";
        alert(
          "Favor de corregir, solo se acepta: F para femenino o M para masculino",
        );
      }
    }
  } else {
    document.getElementById("Medidas").style.visibility = "visible";
  }
  if (cA1 == "" && cA1 <= 0) {
    cA1 = prompt("¡Introduzca la medida de la cintura abdominal!");
    while (cA1 == "" && cA1 <= 0) {
      cA1 = prompt("¡Introduzca el valor de la cintura abdominal!");
    }
  }
  //Termina revisión de datos e inicia calculo con suma de pliegues
  if (pM >= 1 && pP >= 0 && pA >= 2 && pCi >= 1 && pT >= 1) {
    if ((sx = "F")) {
      sumP = +pM + pT + pCi;
    } else {
      sumP = +pM + pP + pA;
      sumP = parseInt(sumP);
    }
    MCA = pesoP - MCG;
    DenC = 0;
    if ((sx == "M")) {
      DenC =
        1.10938 -
        0.0008267 * sumP +
        0.0000016 * (sumP * sumP) -
        0.0002574 * añosC;
    } else if(sx=="F"){
      DenC =
        1.0994921 -
        0.0009929 * sumP +
        0.0000023 * (sumP * sumP) -
        0.0001392 * añosC;
    }
    Tam2 = Tam * 100;
    if ((sx == "M")) {
      indMM = 1.1 * pesoP - 128 * ((pesoP * pesoP) / (Tam2 * Tam2));
    } else if(sx="F") {
      indMM = 1.07 + pesoP - 148 * ((pesoP * pesoP) / (Tam2 * Tam2));
    }
    parseFloat(DenC);
    MCG = 495 / DenC - 450;
    if ((sx == "M" && añosC <= 20)) {
      if (MCG <= 6.2) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 6.2 && MCG <= 14.3) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 13.3 && MCG <= 20.2) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 20.2) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    } 
    if ((sx == "F" && añosC <= 20)) {
      if (MCG <= 15.7) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 6.2 && MCG <= 23.2) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 13.3 && MCG <= 20.2) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 30) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "M" && añosC <= 25)) {
      if (MCG <= 7.3) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 7.3 && MCG <= 15.4) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 15.4 && MCG <= 21.2) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 21.2) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "F" && añosC <= 25)) {
      if (MCG <= 18.4) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 18.4 && MCG <= 23.8) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 23.8 && MCG <= 30.8) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 30.8) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "M" && añosC <= 30)) {
      if (MCG <= 8.4) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 8.4 && MCG <= 16.4) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 16.4 && MCG <= 22.3) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 22.3) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    } 
    if (sx == "F" && añosC <= 30) {
      if (MCG <= 19) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 19 && MCG <= 24.5) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 24.5 && MCG <= 31.5) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 31.5) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "M" && añosC <= 35)) {
      if (MCG <= 9.4) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 9.4 && MCG <= 17.5) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 17.5 && MCG <= 23.4) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 23.4) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "F" && añosC <= 35)) {
      if (MCG <= 19.6) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 19.6 && MCG <= 25.1) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 25.1 && MCG <= 32.1) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 32.1) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "M" && añosC <= 40)) {
      if (MCG <= 12.7) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 12.7 && MCG <= 20.3) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 20.3 && MCG <= 25.6) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 25.6) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    } 
    if ((sx == "F" && añosC <= 40)) {
      if (MCG <= 22.2) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 22.2 && MCG <= 27.3) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 27.3 && MCG <= 32.7) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 32.7) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }

    if ((sx == "M" && añosC <= 45)) {
      if (MCG <= 13.8) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 13.8 && MCG <= 21.3) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 21.3 && MCG <= 26.6) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 26.6) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "F" && añosC <= 45)) {
      if (MCG <= 22.8) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 22.8 && MCG <= 27.9) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 27.9 && MCG <= 34.4) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 34.4) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "M" && añosC <= 50)) {
      if (MCG <= 14.8) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 14.8 && MCG <= 22.4) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 22.4 && MCG <= 27.7) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 27.7) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "F" && añosC <= 50)) {
      if (MCG <= 23.4) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 23.4 && MCG <= 28.6) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 28.6 && MCG <= 35) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 35) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "M" && añosC <= 55)) {
      if (MCG <= 15.9) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 15.9 && MCG <= 23.4) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 23.4 && MCG <= 28.7) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 28.7) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "F" && añosC <= 55)) {
      if (MCG <= 24.1) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 24.1 && MCG <= 29.13) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 29 && MCG <= 35.6) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 35.6) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "M" && añosC > 55)) {
      if (MCG <= 18) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 18 && MCG <= 26.5) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 26.5 && MCG <= 30.3) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 30.3) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    if ((sx == "F" && añosC > 55)) {
      if (MCG <= 26.3) {
        dxMCG = "Bajo en grasa";
      } else if (MCG > 26.3 && MCG <= 31.2) {
        dxMCG = "Con indice graso adecuado";
      } else if (MCG > 31.2 && MCG <= 37) {
        dxMCG = "El indice graso sugiere sobrepeso";
      } else if (MCG > 37) {
        dxMCG = "El indice graso sugiere obesidad";
      }
    }
    ICA = parseFloat(cA1 / (Tam * 100));
    if (sx == "M" && ICA <= 0.35) {
      Ob = "Extremadamente bajo de peso";
    } else if (sx == "M" && ICA < 0.42&&ICA>0.35) {
      Ob = "Bajo de peso";
    }
    if (sx == "M" && ICA >= 0.42&&ICA<.53) {
      Ob = "Con peso adecuado";
    } else if (sx == "M" && ICA >= 0.53) {
      Ob = "Sobrepeso";
    } else if (sx == "M" && ICA >= 0.58) {
      Ob = "Sobrepeso elevado";
    } else if (sx == "M" && ICA >= 0.63) {
      Ob = "Obesidad mórbida";
    }
    if (sx == "F" && ICA <= 0.34) {
      Ob = "Extremadamente bajo de peso";
    } else if (sx == "F" && ICA < 0.42) {
      Ob = "Peso bajo";
    } else if ((sx == "F" && ICA >= 0.42&&ICA<0.49)) {
      Ob = "En peso adecuado";
    } else if (sx == "F" && ICA >= 0.49) {
      Ob = "Sobrepeso";
    } else if (sx == "F" && ICA >= 0.54) {
      Ob = "Sobrepeso elevado";
    } else if (sx == "F" && ICA >= 0.58) {
      Ob = "Obesidad mórbida";
    }
    DenC = parseFloat(DenC);
    S1 = parseFloat(4.95 / DenC) - 4.5;
    B1 = parseFloat(4.57 / DenC) - 4.12;
    let U1 = parseFloat(457 / DenC - 392.8 * 100);
    DenC2 = DenC + " edad " + añosC;
  } else {
    alert(
      "Favor de completar datos, para completar cálculos de valoración de estado nutricional",
    );
  }
  if (Tam >= 0.31 && añosC > 0 && pesoP >= 2) { 
    let est2 = Tam * Tam;
    IndMC = pesoP / est2;
    let PMin=20*est2;
    let PMax=25*est2;
    let DifP=0;
    if (IndMC >= 20 && IndMC <= 25) {
      dxImc = "IMC, normal";
    } else if (IndMC < 20 && IndMC >= 18) {
      DifP=PMin-pesoP;
      dxIMC = "IMC bajo, con un deficit de "+DifP.toFixed(2)+" kg";
    } else if (IndMC < 18) {
       DifP=PMin-pesoP;
      dxIMC = "IMC, muy bajo sugiere desnutrición, con un deficit de "+DifP.toFixed(2)+" kg";
    }
    if (IndMC > 25 && IndMC <= 30) {
      DifPdxIMC=pesoP-PMax;
      dxIMC = "IMC alto, sugiere sobrepeso, por tener "+ DifP.toFixed(2)+" Kg de más"
    } else if (IndMC > 30) {
      DifP=pesoP-PMax;
      dxIMC = "IMC, muy alto sugiere obesidad, por tener "+ DifP.toFixed(2)+" Kg de más"
    } 
  }
  CS= 0;
 alert("sx 403"+sx)
    est1=Tam*100;
   
    alert(est1)
    CS = Math.sqrt((pesoP * est1) / 3600);
    CS = CS.toString();
    CS= CS.substring(0, 5);
      alert("sx 408"+sx)
    CS2 = "La superficie corporal es de " + calcSup + " metros cuadrados";
  if(Tam>0&&pesoP>0){
    Tam2=Tam*Tam;
    indMC=pesoP/Tam2;
    pesoMin=20*Tam2;
    pesoMax=25*Tam2;
    difP=0;
    if(indMC<20&&indMC>=18){
      difP =pesoMin-pesoP;
      dxIMC="El IMC de "+ indMC.toFixed(2)+ " es bajo,  presenta un deficit de "+difP.toFixed(2)+ " Kg"
    }else if(indMC<18){
      difP =pesoMin-pesoP;
      dxIMC="El IMC de "+ indMC.toFixed(2)+ " es muy bajo,  presenta un deficit de "+difP.toFixed(2)+ " Kg, sugiere desnutrición"
    }
    if(indMC>25&&indMC<=30){
      difP=pesoP-pesoMax;
      dxIMC="El IMC de " + indMC.toFixed(2)+ " es alto, presenta un exceso de "+difP.toFixed(2)+ " Kg, sugiere sobrepeso";
    }if(indMC>30&&indMC<=35){
      difP=pesoP-pesoMax;
      dxIMC="El IMC de " + indMC.toFixed(2)+ " es muy alto, presenta un exceso de "+difP.toFixed(2)+ " Kg, sugiere obesidad";
    }
    if(indMC>35){
      difP=pesoP-pesoMax;
      dxIMC="El IMC de " + indMC.toFixed(2)+ " es altisimo, presenta un exceso de "+difP.toFixed(2)+ " Kg, sugiere obesidad patol+ogica";
    }
    if(indMC>=20&&indMC<=25){
      dxIMC="El IMC de " + indMC.toFixed(2)+ " es considerado nomal";
    }
  }
      document.getElementById("Resultados").style.visibility = "visible";
  document.getElementById("pg").innerHTML =
    "La suma de los tres pliegues (pg) es " + sumP + "mm.";
  document.getElementById("pg").style.visibility = "visible";
  document.getElementById("imc").innerHTML =
    " Con una masa corporal activa de " + MCA.toFixed(2) + " kg.";
  document.getElementById("imc").style.visibility = "visible";
  document.getElementById("MCG").innerHTML =
    "Con una masa corporal grasa de " +
    MCG.toFixed(2) +
    " %" +
    ". Según Siri " +
    S1.toFixed(2) * 100 +
    "% y Según Bronzel " +
    B1.toFixed(2) +
    "% <br>";
  document.getElementById("MCG").style.visibility = "visible";
  document.getElementById("Dc").innerHTML =
    "Según Pollack y Siri, la dénsidad corporal es: " +
    DenC.toFixed(2) +
    " kg.";
  document.getElementById("Dc").style.visibility = "visible";
  document.getElementById("Siri").innerHTML =
    "El indice de masa muscular es de es: " + indMM.toFixed(2) + "kg/cm2";
  document.getElementById("Siri").style.visibility = "visible";
  document.getElementById("IMCo").innerHTML=dxIMC;
  document.getElementById("CalCalor").innerHTML=calculoCal;
  document.getElementById("SupCor").innerHTML=inS;
  document.getElementById("Dx").style.visibility = "visible";
  document.getElementById("Dx").innerHTML =
    "Con un índice de cintura/estatura de: " +
    ICA.toFixed(2) +
    " cm y conclusión de -" +
    Ob +
    "\n- con IMC de " +
    IndMC.toFixed(2) +
    "Kg/cm2," +
    dxIMC +
    "\n y por porcentaje de grasa corporal, el Dx es: " +
    dxMCG;
  document.getElementById("Resultados").style.visibility = "visible";
  document.getElementById("continua2").style.visibility = "visible";
  document.getElementById("CalcEd").style.visibility = "hidden";
  document.getElementById("señal1").innerHTML = "Medidas tomadas";
  calcut2 = "La superficie corporal es de " + calcSup.toFixed(2) + " metros cuadrados";
  document.getElementById("IMCo").innerHTML =
    "Índice de masa corporal =" + IndMC.toFixed(2) + " Kg/cm2 " + dxIMC;
  document.getElementById("IMCo").style.visibility = "visible";
  document.getElementById("CalCalor").innerHTML = calculoCal.toFixed(2);
  document.getElementById("CalCalor").style.visibility = "visible";
  document.getElementById("SupCor").innerHTML =  CS2.toFixed(2);
  document.getElementById("SupCor").style.visibility = "visible";
  document.getElementById("Resultados").style.visibility = "visible";
  document.getElementById("continua1").style.visibility = "visible";
  document.getElementById("señal1").innerHTML = "Medidas tomadas";
  document.getElementById("continua1").style.visibility = "hidden";
  elemento = document.getElementById("Interrogatorio");
  elemento.scrollIntoView({ behavior: "auto" });
}
function CalculaEdad() {
  FeNac = document.getElementById("FechN").value;
  añoN = FeNac.substr(0, 4);
  mesN = FeNac.substr(5, 2);
  diaN = FeNac.substr(8, 2);
  hoy = new Date();
  añoA = hoy.getFullYear();
  mesA = hoy.getMonth() + 1;
  diaA = hoy.getDate();
  diasC = 0;
  mesesC = 0;
  añosC = 0;
  Ed = "Edad ";
  if (diaN > diaA) {
    diasC = diaA + 30 - diaN;
    mesN = parseInt(mesN) + 1;
  } else {
    diasC = diaA - diaN;
  }
  if (mesN >= mesA) {
    mesesC = parseInt(mesA) + 12 - parseInt(mesN);
    añoN = parseInt(añoN) + 1;
  } else {
    mesesC = mesA - menN;
  }
  añosC = parseInt(añoA) - parseInt(añoN);
  Ed = Ed + añosC + " años " + mesesC + " meses " + diasC + " dias";
  document.getElementById("DatosN1").style.visibility = "visible";
  document.getElementById("Edad").innerHTML =
    "Fecha de nacimiento: " + diaN + "-" + mesN + "-" + añoN + ": " + Ed;
  document.getElementById("continua1").style.visibility = "visible";
  alert(
    "¡¡Ahora complemente la altura de su paciente en metros, el peso en Kg y marque el sexo, despues de oprimir el botón de continuación!!",
  );
  document.getElementById("CalcEdad").style.visibility = "hidden";
}
function Continua2() {
  Tam = parseFloat(document.getElementById("estat").value);
  pesoP = parseFloat(document.getElementById("peso").value);
  if (pesoP > 0 && Tam > 0) {
    document.getElementById("Medidas").style.visibility = "visible";
    document.getElementById("CalcEd").style.visibility = "hidden";
    document.getElementById("continua2").style.visibility = "visible";
    document.getElementById("SigueRe").style.visibility = "visible";
  } else {
    alert(pesoP + " " + Tam);
    alert("¡¡favor de completar la información requerida!!");
  }
}
function imprimeDoc() {
  document.getElementById("Inst1").hidden = "Valores introducidos:";
  document.getElementById("SexM").hidden = "Sexo ";
  document.getElementById("btnCE").style.visibility = "hidden";

  document.getElementById("continua2").style.visibility = "hidden";
  document.getElementById("btCont2").style.visibility = "hidden";
  imprime();
}
function imprime() {
  document.getElementById("Final2").style.visibility = "hidden";
  window.print();
  Regresa = confirm("¿Desea reiniciar el programa ?");
  if (Regresa) {
    iniciar();
  } else {
    return;
  }
}

window.addEventListener("load", iniciar);
