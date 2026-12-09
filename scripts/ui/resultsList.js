const section = document.querySelector('#results');
const list = document.querySelector('#results-list');

export function renderResults(cities, onSelect) {
  list.replaceChildren();

  cities.forEach((city) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';

    // Algunos lugares no traen región o país
    const location = [city.admin1, city.country].filter(Boolean).join(', ');
    button.textContent = location ? `${city.name} - ${location}` : city.name;

    button.addEventListener('click', () => onSelect(city));

    item.append(button);
    list.append(item);
  });

  section.hidden = false;
}

export function hideResults() {
  section.hidden = true;
  list.replaceChildren();
}