const card = document.querySelector('#gusts');

// Muestra las ráfagas y aplica un estilo distinto cuando superan el límite.
// Los nombres entre llaves se extraen del objeto recibido como argumento.
export function renderGusts({ gusts, isGustAlert }) {
  const title = document.createElement('h2');
  title.textContent = 'Ráfagas de viento';

  const text = document.createElement('p');
  // El operador ? : elige el mensaje según haya alerta o no.
  text.textContent = isGustAlert
    ? `⚠️ Alerta: ráfagas fuertes de ${gusts}`
    : `Ráfagas de ${gusts}`;

  card.replaceChildren(title, text);
  // Añade o quita la clase CSS alert según el valor true/false.
  card.classList.toggle('alert', isGustAlert);
  card.hidden = false;
}

// Oculta la alerta anterior antes de mostrar el clima de otra ciudad.
export function hideGusts() {
  card.hidden = true;
}