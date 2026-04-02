'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

type Service = {
  _id: string
  name: string
  description: string
  price: number
  category: string
  available: boolean
}

type ServicesResponse = {
  count: number
  services: Service[]
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function fetchServices() {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch('/api/services')

      if (!response.ok) {
        throw new Error('Помилка завантаження послуг')
      }

      const data: ServicesResponse = await response.json()
      setServices(data.services)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Невідома помилка')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchServices()
  }, [])

  async function handleDelete(id: string) {
    const confirmed = window.confirm('Видалити цю послугу?')
    if (!confirmed) return

    try {
      const response = await fetch(`/api/services/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error || 'Помилка видалення')
      }

      fetchServices()
    } catch (err) {
      if (err instanceof Error) {
        alert(err.message)
      } else {
        alert('Невідома помилка')
      }
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center bg-white text-black">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-black"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-black shadow-sm">
        <p className="font-medium text-red-600">{error}</p>
        <button
          onClick={fetchServices}
          className="mt-3 rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Спробувати ще раз
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white px-6 py-8 text-black">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-black">
          Послуги ({services.length})
        </h1>

        <Link
          href="/dashboard/services/new"
          className="rounded-lg bg-black px-4 py-2 font-medium text-white hover:bg-gray-800"
        >
          + Додати послугу
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Назва
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Категорія
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Ціна
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Наявність
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Дії
              </th>
            </tr>
          </thead>

          <tbody>
            {services.map((service) => (
              <tr
                key={service._id}
                className="border-t border-gray-200 hover:bg-gray-50"
              >
                <td className="px-6 py-4 font-medium text-black">
                  <Link
                    href={`/dashboard/services/${service._id}`}
                    className="text-blue-600 hover:text-blue-800 hover:underline"
                  >
                    {service.name}
                  </Link>
                </td>

                <td className="px-6 py-4 text-gray-800">{service.category}</td>

                <td className="px-6 py-4 font-medium text-gray-900">
                  {service.price} грн
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                      service.available
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {service.available ? 'В наявності' : 'Недоступна'}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/dashboard/services/${service._id}/edit`}
                      className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      Редагувати
                    </Link>

                    <button
                      onClick={() => handleDelete(service._id)}
                      className="font-medium text-red-600 hover:text-red-800 hover:underline"
                    >
                      Видалити
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}