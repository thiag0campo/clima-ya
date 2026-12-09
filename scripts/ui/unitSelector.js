const buttons = document.querySelectorAll('#unit-selector button');

export function markUnit(unit) {
  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', button.dataset.unit === unit);
  });
}

export function onUnitChange(callback) {
  buttons.forEach((button) => {
    button.addEventListener('click', () => callback(button.dataset.unit));
  });
}