const list = document.querySelector('#history-list');

export function renderHistory(cities, onSelect, onRemove) {
  list.replaceChildren();

  cities.forEach((city) => {
    const item = document.createElement('li');

    const cityButton = document.createElement('button');
    cityButton.type = 'button';
    cityButton.textContent = [city.name, city.admin1, city.country].filter(Boolean).join(', ');
    cityButton.addEventListener('click', () => onSelect(city));

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = 'Eliminar';
    removeButton.addEventListener('click', () => onRemove(city.id));

    item.append(cityButton, removeButton);
    list.append(item);
  });
}