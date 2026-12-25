const OSRM_URL = 'https://router.project-osrm.org/route/v1/driving';

export async function getRoute(start, destination) {
  const coordinates = [
    `${start.longitude},${start.latitude}`,
    `${destination.longitude},${destination.latitude}`,
  ].join(';');

  const url = `${OSRM_URL}/${coordinates}?overview=full&geometries=geojson&steps=false`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Не удалось получить маршрут от сервера');
  }

  const data = await response.json();

  if (
    data.code !== 'Ok' ||
    !data.routes ||
    data.routes.length === 0
  ) {
    throw new Error('Маршрут не найден');
  }

  const route = data.routes[0];

  return {
    distance: route.distance,
    duration: route.duration,
    geometry: route.geometry,
  };
}