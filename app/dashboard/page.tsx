import Link from "next/link";
import StatsCard from "../../components/StatsCard";
import { getServiceStats } from "../../lib/helpers";

export default function DashboardPage() {
  const stats = getServiceStats();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Dashboard автосервісу
      </h1>

      <p className="text-gray-700 mb-8">
        Огляд послуг і записів клієнтів.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatsCard title="Послуги" value={stats.total} color="blue" />
        <StatsCard title="Доступні" value={stats.available} color="green" />
        <StatsCard
          title="Середня ціна"
          value={`${stats.avgPrice} грн`}
          color="purple"
        />
      </div>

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