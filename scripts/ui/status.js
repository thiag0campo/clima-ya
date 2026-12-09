const button = document.querySelector('#search-button');
const message = document.querySelector('#message');

export function showMessage(text) {
  message.textContent = text;
}

export function setLoading(isLoading) {
  button.disabled = isLoading;
  button.textContent = isLoading ? 'Buscando...' : 'Buscar';
  document.querySelectorAll('#unit-selector button').forEach((unitButton) => {
  unitButton.disabled = isLoading;
});
}