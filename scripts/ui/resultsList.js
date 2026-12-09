const section = document.querySelector('#results');
const list = document.querySelector('#results-list');

// Construye un botón por cada coincidencia y asocia la selección con onSelect.
export function renderResults(cities, onSelect) {
  // Borra los resultados anteriores antes de dibujar los nuevos.
  list.replaceChildren();

  // Repite el bloque para cada ciudad recibida de la API.
  cities.forEach((city) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';

    // Algunos lugares no traen región o país
    const location = [city.admin1, city.country].filter(Boolean).join(', ');
    // textContent muestra el texto como texto, en lugar de tratarlo como HTML.
    button.textContent = location ? `${city.name} - ${location}` : city.name;

    // La función onSelect se ejecuta más tarde, cuando la persona pulsa el botón.
    button.addEventListener('click', () => onSelect(city));

    item.append(button);
    // Agrega cada fila a la lista visible en el documento.
    list.append(item);
  });

  section.hidden = false;
}

export function hideResults() {
  // También se vacía la lista para que una búsqueda nueva no mezcle resultados.
  section.hidden = true;
  list.replaceChildren();
}