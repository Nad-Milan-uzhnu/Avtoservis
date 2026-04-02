import Link from "next/link";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Dashboard автосервісу
      </h1>

      <p className="text-gray-700 mb-8">
        Оберіть розділ: Послуги або Записи.
      </p>

      {/* 🔹 Карточки */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">
            Послуги
          </h2>
          <p className="text-3xl font-bold text-blue-600">3</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">
            Записи
          </h2>
          <p className="text-3xl font-bold text-green-600">3</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">
            Сьогодні
          </h2>
          <p className="text-3xl font-bold text-purple-600">2</p>
        </div>
      </div>

      {/* 🔹 Швидкі дії */}
      <div className="flex gap-4">
        <Link
          href="/dashboard/services"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Перейти до послуг
        </Link>

        <Link
          href="/dashboard/appointments"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          Перейти до записів
        </Link>
      </div>
    </div>
  );
}