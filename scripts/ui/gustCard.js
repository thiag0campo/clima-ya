const card = document.querySelector('#gusts');

export function renderGusts({ gusts, isGustAlert }) {
  const title = document.createElement('h2');
  title.textContent = 'Ráfagas de viento';

  const text = document.createElement('p');
  text.textContent = isGustAlert
    ? `⚠️ Alerta: ráfagas fuertes de ${gusts}`
    : `Ráfagas de ${gusts}`;

  card.replaceChildren(title, text);
  card.classList.toggle('alert', isGustAlert);
  card.hidden = false;
}

export function hideGusts() {
  card.hidden = true;
}