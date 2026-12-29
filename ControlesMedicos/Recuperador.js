function exportFarmMedicData() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("basedeSV");
    request.onsuccess = function (event) {
      const db = event.target.result;
      const transaction = db.transaction("SignosV", "readonly");
      const store = transaction.objectStore("SignosV");

      const getAllRequest = store.getAll();

      getAllRequest.onsuccess = function () {
        resolve(getAllRequest.result);
      };
      getAllRequest.onerror = function () {
        reject("Error al obtener los datos de SignosV");
      };
    };
    request.onerror = function () {
      reject("Error al abril la base de datos basedeSV");
    };
  });
}
function downloadFarmMedicBackup(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "aplication/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "SignosV_backup.json";
  a.click();
  URL.revokeObjectURL(url);
}
exportSVData()
  .then((data) => {
    alert("Datos exportados: ", data);
    downloadSVBackup(data);
  })
  .catch((error) => {
    alert("Error: ", error);
  });
function restoreFarmmedicData(dataArry) {
  request.onsuccess = function (event) {
    const db = event.target.result;
    const transaction = db.transaction("SignosV", "readwrite");
    const store = transaction.objectStore("SignosV");
    dataArray.forEach((item) => {
      store.put(item);
    });
  };
}
