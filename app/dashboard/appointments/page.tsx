const appointments = [
  {
    id: 1,
    client: "Іван Петренко",
    car: "Volkswagen Passat",
    service: "Заміна мастила",
    date: "2026-04-05",
    status: "Підтверджено",
  },
  {
    id: 2,
    client: "Марія Коваль",
    car: "Skoda Octavia",
    service: "Комп'ютерна діагностика",
    date: "2026-04-06",
    status: "Очікує",
  },
  {
    id: 3,
    client: "Олег Сидоренко",
    car: "Ford Focus",
    service: "Ремонт ходової",
    date: "2026-04-07",
    status: "Виконано",
  },
];

export default function AppointmentsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">
        Записи клієнтів
      </h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Клієнт
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Авто
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Послуга
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Дата
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Статус
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {appointments.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">
                  {item.client}
                </td>
                <td className="px-6 py-4 text-gray-700">{item.car}</td>
                <td className="px-6 py-4 text-gray-700">{item.service}</td>
                <td className="px-6 py-4 text-gray-700">{item.date}</td>
                <td className="px-6 py-4">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      item.status === "Виконано"
                        ? "bg-green-100 text-green-700"
                        : item.status === "Підтверджено"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}