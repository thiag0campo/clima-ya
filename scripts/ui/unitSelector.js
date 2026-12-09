const buttons = document.querySelectorAll('#unit-selector button');

// Marca visualmente y para tecnologías de asistencia la unidad elegida.
export function markUnit(unit) {
  // forEach repite la misma acción para cada botón encontrado.
  buttons.forEach((button) => {
    // dataset.unit lee el valor escrito en el atributo HTML data-unit.
    // La comparación da true al botón elegido y false a los demás.
    button.setAttribute('aria-pressed', button.dataset.unit === unit);
  });
}

// Registra una función para ejecutarla cuando se pulse cualquier unidad.
export function onUnitChange(callback) {
  buttons.forEach((button) => {
    // Al hacer clic, avisa a main.js cuál unidad se pulsó.
    button.addEventListener('click', () => callback(button.dataset.unit));
  });
}