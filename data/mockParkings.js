const names = [
  'Парковка у торгового центра',
  'Парковка возле офиса',
  'Городская парковка',
  'Парковка у вокзала',
  'Парковка возле аэропорта',
  'Парковка у жилого комплекса',
  'Парковка возле ресторана',
];

const streets = [
  'Центральная улица',
  'Парковая улица',
  'Лесная улица',
  'Мира',
  'Советская',
  'Школьная',
  'Набережная',
];

const cities = [
  'Москва',
  'Санкт-Петербург',
  'Казань',
  'Нижний Новгород',
  'Екатеринбург',
];

const clients = [
  'Александр Иванов',
  'Мария Петрова',
  'Дмитрий Смирнов',
  'Анна Кузнецова',
  'Сергей Волков',
  'Елена Попова',
  'Андрей Соколов',
];

const statuses = [
  'pending',
  'in_progress',
  'completed',
  'cancelled',
];

const priorities = ['low', 'medium', 'high'];

export const mockParkings = Array.from(
  { length: 35 },
  (_, index) => {
    const id = `parking-${index + 1}`;
    const client = clients[index % clients.length];
    const city = cities[index % cities.length];
    const street = streets[index % streets.length];
    const status = statuses[index % statuses.length];

    const latitude = 55.75 + index * 0.008;
    const longitude = 37.61 + index * 0.006;

    return {
      id,
      title: names[index % names.length],
      description: `Сохранённое место парковки №${index + 1}`,

      client: {
        name: client,
        phone: `+7 900 000 ${String(1000 + index)}`,
        email: `client${index + 1}@example.com`,
      },

      address: {
        country: 'Россия',
        city,
        street,
        building: String((index % 50) + 1),
        fullAddress: `${city}, ${street}, дом ${(index % 50) + 1}`,
      },

      coordinates: {
        latitude,
        longitude,
      },

      status,

      statusHistory: [
        {
          status: 'pending',
          date: '2026-12-01T10:00:00.000Z',
          comment: 'Парковка добавлена',
        },
        {
          status,
          date: `2026-12-${String((index % 20) + 1).padStart(2, '0')}T12:00:00.000Z`,
          comment: 'Обновление статуса',
        },
      ],

      priority: priorities[index % priorities.length],

      photos: [
        {
          id: `${id}-photo-1`,
          uri: `https://picsum.photos/seed/kost${index + 1}/800/600`,
          description: 'Фотография места парковки',
        },
      ],

      createdAt: `2026-12-${String((index % 20) + 1).padStart(2, '0')}T10:00:00.000Z`,
      updatedAt: '2026-12-22T10:00:00.000Z',
    };
  }
);

export default mockParkings;