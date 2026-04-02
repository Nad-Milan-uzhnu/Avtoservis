import { getServiceStats } from '@/lib/helpers'

export default async function DashboardPage() {
  const stats = await getServiceStats()

  return (
    <div className="min-h-screen bg-white px-6 py-8 text-black">
      <h1 className="mb-8 text-3xl font-bold">Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Усього послуг</p>
          <p className="mt-2 text-3xl font-bold text-black">{stats.total}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Доступні</p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {stats.available}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Недоступні</p>
          <p className="mt-2 text-3xl font-bold text-red-600">
            {stats.unavailable}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Середня ціна</p>
          <p className="mt-2 text-3xl font-bold text-black">
            {stats.avgPrice} грн
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-gray-500">Кількість категорій</p>
        <p className="mt-2 text-2xl font-bold text-black">
          {stats.categoriesCount}
        </p>
      </div>
    </div>
  )
}