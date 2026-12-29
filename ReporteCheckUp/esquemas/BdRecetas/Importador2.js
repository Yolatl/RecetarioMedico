function leertArchivoJSON(callback) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json";
}
function validarJSON(jsonData) {
  if (typeof jsonData !== "object" || jsonData === null) {
    alert("El JSON no  es  un objeto vállido");
    return false;
  }
  for (const storeName in jsonData) {
    if (!Array.isArray(jsonData[storeName])) {
      alert(`La propiedad "${storeName}" no es un arreglo`);
      return false;
    }
  }
  return true;
}
leerArchivoJSON((jsonData) => {
  if (validarJSON_(jsonData)) {
    restaurarDatosEnIndexedDB(jsonData);
  } else {
    console.error("Archivo JSON inválido, no se restauran los datos");
  }
});
