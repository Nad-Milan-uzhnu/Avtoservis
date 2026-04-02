export function getServiceStats() {
  const services = [
    {
      id: 1,
      name: "Заміна мастила",
      price: 800,
      duration: "30 хв",
      available: true,
      category: "ТО",
    },
    {
      id: 2,
      name: "Комп'ютерна діагностика",
      price: 600,
      duration: "40 хв",
      available: true,
      category: "Діагностика",
    },
    {
      id: 3,
      name: "Ремонт ходової",
      price: 2500,
      duration: "2 год",
      available: false,
      category: "Ремонт",
    },
  ];

  const total = services.length;
  const available = services.filter((item) => item.available).length;
  const unavailable = total - available;

  const categories = [...new Set(services.map((item) => item.category))];

  const avgPrice = Math.round(
    services.reduce((sum, item) => sum + item.price, 0) / total
  );

  return {
    total,
    available,
    unavailable,
    categoriesCount: categories.length,
    avgPrice,
  };
}