
const API_URL = 'https://swapi.dev/api/planets/';

// API'den gezegen verilerini getirir.
export async function getPlanets(url = API_URL) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Gezegen verileri alınamadı.');
  }

  const data = await response.json();

  return {
    planets: data.results,
    next: data.next,
    count: data.count,
  };
}
