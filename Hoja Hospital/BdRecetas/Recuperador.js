function exportFarmMedicData() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("basedeFarms");
    request.onsuccess = function (event) {
      const db = event.target.result;
      const transaction = db.transaction("farmMedic", "readonly");
      const store = transaction.objectStore("farmMedic");

      const getAllRequest = store.getAll();

      getAllRequest.onsuccess = function () {
        resolve(getAllRequest.result);
      };
      getAllRequest.onerror = function () {
        reject("Error al obtener los datos de farmMedic");
      };
    };
    request.onerror = function () {
      reject("Error al abril la base de datos basedeFarms");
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
  a.download = "farmMedic_backup.json";
  a.click();
  URL.revokeObjectURL(url);
}
exportFarmMedicData()
  .then((data) => {
    alert("Datos exportados: ", data);
    downloadFarmMedicBackup(data);
  })
  .catch((error) => {
    alert("Error: ", error);
  });
function restoreFarmmedicData(dataArry) {
  request.onsuccess = function (event) {
    const db = event.target.result;
    const transaction = db.transaction("farmMedic", "readwrite");
    const store = transaction.objectStore("farmMedic");
    dataArray.forEach((item) => {
      store.put(item);
    });
  };
}
