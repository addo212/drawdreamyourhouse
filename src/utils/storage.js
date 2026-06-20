import { STORAGE_KEY, emptyPlan } from "../constants";

// Simpan denah ke localStorage browser.
export const savePlan = (plan) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    return true;
  } catch {
    return false;
  }
};

// Muat denah dari localStorage. Mengembalikan null bila tidak ada.
export const loadPlan = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return normalizePlan(JSON.parse(raw));
  } catch {
    return null;
  }
};

// Pastikan objek denah punya semua field yang diharapkan.
export const normalizePlan = (data) => {
  const base = emptyPlan();
  if (!data || typeof data !== "object") return base;
  return {
    walls: Array.isArray(data.walls) ? data.walls : base.walls,
    rooms: Array.isArray(data.rooms) ? data.rooms : base.rooms,
    doors: Array.isArray(data.doors) ? data.doors : base.doors,
    windows: Array.isArray(data.windows) ? data.windows : base.windows,
    texts: Array.isArray(data.texts) ? data.texts : base.texts,
  };
};

// Unduh denah sebagai file JSON.
export const exportJson = (plan, filename = "denah-rumah.json") => {
  const blob = new Blob([JSON.stringify(plan, null, 2)], {
    type: "application/json",
  });
  triggerDownload(URL.createObjectURL(blob), filename);
};

// Unduh data URL gambar sebagai PNG.
export const exportPng = (dataUrl, filename = "denah-rumah.png") => {
  triggerDownload(dataUrl, filename);
};

const triggerDownload = (url, filename) => {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Baca file JSON yang diunggah pengguna -> objek denah.
export const importJsonFile = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        resolve(normalizePlan(JSON.parse(reader.result)));
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
