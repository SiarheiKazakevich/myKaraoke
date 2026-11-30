const DB_NAME = "myKaraokeDB";
const DB_VERSION = 1;
const STORE_NAME = "songs";

// Открываем базу данных
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: "id",
        });
      }
    };
    request.onsuccess = () => {
      resolve(request.result);
    };
    request.onerror = () => {
      reject(request.error);
    };
  });
}
// Получаем все сохранённые песни
export async function getAllSongs() {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getALL();

    reject.onsuccess = () => {
      resolve(request.result);
      db.close();
    };
    request.onerror = () => {
      reject(request.error);
      db.close();
    };
  });
}

// Сохраняем новую песню
export async function saveSong(song) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    store.put(song);

    transaction.oncomplete = () => {
      resolve(song);
      db.close();
    };
    transaction.onerror = () => {
      reject(transaction, error);
      db.close();
    };
  });

}
// Удаляем песню
export async function deleteSong(id) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    store.delete(id);
    transaction.oncomplete = () => {
      resolve();
      db.close();
    };
    transaction.onerror = () => {
      reject(transaction.error);
      db.close();
    };
  });
}