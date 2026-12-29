function leertArchivoJSON(callback){
  const input=document.createElement("input");
  input.type="file";
  input.accept='.json'

  input.onchange=(event)=>{
    const file=event.target.files[0];
    if(!file)return;

    const reader=new FileReader();
    reader.onload=(e)=>{
      try{
        const jsonData=JSON.parse(e.target.result);
        callback(jsonData);
      }catch(error){
        console.error("Error al pasear el JSON:",error);
      }
    };
    reader.readAsText(file);
  };
  input.click();
}
function restoreFarmMedicData(jsonData) {
  alert("hola")
  const request =indexedDB('farmMedic',1)
  request.onsucces=(event)=>{
    const db=event.target.result;
    const transaction=db.transaction(Object.keys(jsonData),'readwrite');
    transaction.oncomplete=()=>{
      alert('Restauración completa');
    };
    transaction.onerror=(event)=>{
      alert("Error en la transacción: ",event.target.error);
    };
    for(const storeName in jsonData){
      const store=transaction.objectStore(storeNane);
      jsonData[storeName].forEach((item)=>{
        store.put(item);
      });
    }
  };
  request.onerror=(event)=>{
  alert("Error al abrir la base de datos: ", event.target.error);
};
}
leerArchivoJSON((jsonData)=>{
  restaurarDatosEnIndexedDB(jsonData);
});
window.addEventListener("load",leerArchivoJSON)



