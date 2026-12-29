let FC,FR,Temp,TAS,TAD,Peso,Talla,SatO2,Glic,fecha,bd,cajadatos;
const Nombre = localStorage.getItem("Nombre")+ " " + localStorage.getItem("Apellidos");
const Diag=localStorage.getItem("Diagnosticos");
const Edad=localStorage.getItem("Edad");
let claveP=localStorage.getItem("Clave") 
function iniciar(){
    document.getElementById("lblNombre").innerHTML="Nombre : "+Nombre+ " de "+ Edad + " años de edad  con diagnóstico de: " + Diag;
    cajadatos = document.getElementById("cajadatos");
    let boton = document.getElementById("btnGuarda");
    let solicitud = indexedDB.open("basedeSV");
    solicitud.addEventListener("error", mostrarerror);
    solicitud.addEventListener("success", comenzar);
    solicitud.addEventListener("upgradeneeded", crearbd);
}
function mostrarerror(evento) {
  alert("Error: " + evento.code + " " + evento.message);
}
function comenzar(evento) {
  bd = evento.target.result;
  mostrar();
}
function crearbd(evento) {
  let basedePacien = evento.target.result;
  let almacen = basedePacien.createObjectStore("SignosV", {
    keyPath: "id"});
  almacen.createIndex("BuscaFec","Fecha",{unique:false});
  almacen.createIndex("BuscaPac","Ident",{unique:false});
}
function RevSV(){
    FC=document.getElementById("inpFC").value;
    FR=document.getElementById("inpFR").value;
    Temp=document.getElementById("inpTemp").value;
    TAS=document.getElementById("inpTAS").value;
    TAD=document.getElementById("inpTAD").value;
    Peso=document.getElementById("inpPeso").value;
    Talla=document.getElementById("inpEst").value;
    SatO2=document.getElementById("inpSatO2").value;
    Glic=document.getElementById("inpGlicC").value;
    while(FC==""||FC<5||FC>350){
            FC=prompt("Marque una cifra que indique la frecuencia cardíaca creible");
            document.getElementById("inpFC").value=FC;
        }
    while(FR==""||FR<0||FR<5||FR>40){
        FR=prompt("Marque una cifra que indique la frecuencia respiratoria creible");
        document.getElementById("inpFR").value=FR;
    }
    while(Temp==""||Temp<10||Temp>45){
        Temp=prompt("Marque una cifra que indique una temperatura creible ");
        document.getAnimations("inpTemp").value=Temp;
    }
    while(TAS==""||TAS<21||TAS>350){
        TAS=prompt("Marque una cifra de presión arterial sistólica creible ");
        document.getElementById("inpTAS").value=TAS;
    }
    while(TAD==""||TAD<10||TAD>250){
        TAS=prompt("Marque una cifra de presión arterial diastólica creible ");
        document.getElementById("inpTAD").value=TAD;
    }    
    while(Peso==""||Peso<1||Peso>450){
        Peso=prompt("Marque una cifra de peso creible ");
        document.getElementById("inpPeso").value=Peso;
    }
    while(Talla==""||Talla<.21||Talla>3.2){
        Talla=prompt("Marque una cifra de estatura creible ");
        document.getElementById("inpEst").value=Talla;
    }
    while(SatO2==""||SatO2<10||SatO2>100){
        SatO2=prompt("Marque una cifra que indique la saturación de óxigeno creible");
        document.getElementById("inpSatO2").value =SatO2;
    }
    while(Glic==""||Glic<1||Glic>600){
        Glic=prompt("Marque una cifra que indique la cifra de glucosa capilar creible");
        ocument.getElementById("inpGlicC").value =Glic;
    }
    fecha=new Date();
    var transaccion=bd.transaction(["SignosV"],"readwrite");
    var almacen=transaccion.objectStore("SignosV");
    transaccion.addEventListener("complete",mostrar);
    fEC1= fecha.getDate()+"-"+fecha.getMonth();
    ClavePac=Nombre.substring(0,2)+Diag.substring(0,2)+fEC1;
    alert(claveP+" - " + fecha +" - "+FC +" - " + FR)
    var solicitud=almacen.add({id:claveP,Dia:fecha,FrecC:FC,FrecR:FR,Temperatura:Temp,TenAS:TAS,TenAD:TAD,Volumen:Peso,Estatura:Talla,Oxigeno:SatO2,Glicemia:Glic,Ident:ClavePac})
    document.getElementById("inpFC").value="";
    document.getElementById("inpFR").value="";
    document.getElementById("inpTemp").value="";
    document.getElementById("inpTAS").value="";
    document.getElementById("inpTAD").value="";
    document.getElementById("inpPeso").value="";
    document.getElementById("inpEst").value="";
    document.getElementById("inpSatO2").value="";
    document.getElementById("inpGlicC").value="";
}
function mostrar(){
    cajadatos.innerHTML="";
    var transaccion=bd.transaction(["SignosV"]);
    var almacen=transaccion.objectStore("SignosV");
    var puntero=almacen.openCursor();
    puntero.addEventListener("success",mostrarLista);
}
function mostrarLista(evento){
    var puntero=evento.target.result;   
    if(puntero){
        alert("Hola 104" + puntero)
        cajadatos.innerHTML+="<div>" + "Clave "+ puntero.id + " Fecha "+ puntero.Dia + " F.C. "+ puntero.FrecC +" F.R. " + puntero.FrecR + " Temperatura "+ puntero.Temperatura + " T.A. " + puntero.TenAS + "/"+puntero.TenAD+ " Peso "+ puntero.Volumen+" Estatura "+ puntero.Estatura + " Saturación de O2 " + puntero.Oxigeno+ ( "Glicemia capilar" ) + puntero.Glicemia  +"</div>";
        puntero.continue();
    }else{
        alert("107 Hola")
        cajadatos.innerHTML="No hay registros"
    }
}
window.addEventListener("load",iniciar);
