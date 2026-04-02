import Link from "next/link";
import FavoriteButton from "../../../components/FavoriteButton";

const services = [
  {
    id: 1,
    name: "Заміна мастила",
    price: 800,
    duration: "30 хв",
  },
  {
    id: 2,
    name: "Комп'ютерна діагностика",
    price: 600,
    duration: "40 хв",
  },
  {
    id: 3,
    name: "Ремонт ходової",
    price: 2500,
    duration: "2 год",
  },
];

export const metadata = {
  title: "Послуги",
};

export default function ServicesPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Послуги</h1>

        <Link
          href="/dashboard/services/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Додати послугу
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full text-gray-900">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">
                Назва
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">
                Ціна
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">
                Тривалість
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">
                Дія
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {services.map((service) => (
              <tr key={service.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-2">
  {service.name}
  <FavoriteButton serviceId={service.id} />
</td>
                <td className="px-6 py-4 text-gray-800">
                  {service.price} грн
                </td>
                <td className="px-6 py-4 text-gray-800">
                  {service.duration}
                </td>
                <td className="px-6 py-4">
                  <Link
                    href={`/dashboard/services/${service.id}`}
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Переглянути
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}