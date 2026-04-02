const services = [
  {
    id: 1,
    name: "Заміна мастила",
    price: 800,
    duration: "30 хв",
    description: "Швидка заміна мастила та фільтрів.",
  },
  {
    id: 2,
    name: "Комп'ютерна діагностика",
    price: 600,
    duration: "40 хв",
    description: "Перевірка електронних систем автомобіля.",
  },
  {
    id: 3,
    name: "Ремонт ходової",
    price: 2500,
    duration: "2 год",
    description: "Ремонт і заміна деталей ходової частини.",
  },
];

export default async function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const service = services.find((item) => item.id === Number(id));

  if (!service) {
    return <h1 className="text-2xl font-bold">Послугу не знайдено</h1>;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h1 className="text-3xl font-bold mb-4">{service.name}</h1>

      <p className="mb-2">
        <strong>Ціна:</strong> {service.price} грн
      </p>

      <p className="mb-2">
        <strong>Тривалість:</strong> {service.duration}
      </p>

      <p>
        <strong>Опис:</strong> {service.description}
      </p>
    </div>
  );
}