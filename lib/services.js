let services = [
  {
    id: 1,
    name: 'Заміна мастила',
    description: 'Швидка заміна моторного мастила та фільтрів.',
    price: 1200,
    category: 'Техобслуговування',
    available: true,
  },
  {
    id: 2,
    name: 'Діагностика двигуна',
    description: 'Комп’ютерна перевірка стану двигуна та систем авто.',
    price: 800,
    category: 'Діагностика',
    available: true,
  },
  {
    id: 3,
    name: 'Ремонт підвіски',
    description: 'Перевірка та ремонт елементів підвіски.',
    price: 2500,
    category: 'Ремонт',
    available: true,
  },
  {
    id: 4,
    name: 'Заміна гальмівних колодок',
    description: 'Заміна передніх або задніх гальмівних колодок.',
    price: 1600,
    category: 'Гальмівна система',
    available: true,
  },
  {
    id: 5,
    name: 'Шиномонтаж',
    description: 'Монтаж, балансування та перевірка коліс.',
    price: 1000,
    category: 'Шини та диски',
    available: false,
  },
]

let nextId = 6

export { services }

export function getServiceById(id) {
  return services.find((service) => service.id === Number(id))
}

export function getCategories() {
  return ['Всі', ...new Set(services.map((item) => item.category))]
}

export function addService(data) {
  const newService = {
    id: nextId++,
    name: data.name,
    description: data.description || '',
    price: Number(data.price),
    category: data.category || 'Інше',
    available: data.available !== undefined ? data.available : true,
  }

  services.push(newService)
  return newService
}

export function updateService(id, data) {
  const index = services.findIndex((service) => service.id === Number(id))
  if (index === -1) return null

  services[index] = {
    ...services[index],
    ...data,
    id: services[index].id,
  }

  return services[index]
}

export function deleteService(id) {
  const index = services.findIndex((service) => service.id === Number(id))
  if (index === -1) return null

  const deleted = services[index]
  services.splice(index, 1)
  return deleted
}