// localStorage solo guarda texto; por eso convertimos entre texto y JSON.
export function readJSON(key, fallback) {
  try {
    // JSON.parse convierte el texto guardado en un valor que JavaScript puede usar.
    // Si la clave no existe, getItem devuelve null y se utiliza fallback.
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    // Datos dañados o almacenamiento bloqueado
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    // JSON.stringify convierte el valor en texto para poder guardarlo.
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // El navegador puede bloquear el almacenamiento; se registra el motivo.
    console.error(error);
  }
}