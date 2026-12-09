const list = document.querySelector('#history-list');

// Dibuja el historial; cada fila permite volver a consultar o eliminar una ciudad.
export function renderHistory(cities, onSelect, onRemove) {
  list.replaceChildren();

  cities.forEach((city) => {
    // Cada ciudad se muestra en su propia fila de la lista.
    const item = document.createElement('li');

    const cityButton = document.createElement('button');
    cityButton.type = 'button';
    cityButton.textContent = [city.name, city.admin1, city.country].filter(Boolean).join(', ');
    // onSelect y onRemove son funciones recibidas desde main.js.
    cityButton.addEventListener('click', () => onSelect(city));

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = 'Eliminar';
    // Al pulsar Eliminar, se envía el identificador de esta ciudad a main.js.
    removeButton.addEventListener('click', () => onRemove(city.id));

    // Los dos botones quedan dentro de la fila de la ciudad.
    item.append(cityButton, removeButton);
    list.append(item);
  });
}