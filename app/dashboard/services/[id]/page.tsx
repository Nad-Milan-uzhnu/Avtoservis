'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'

type Service = {
  id: number
  name: string
  description: string
  price: number
  category: string
  available: boolean
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)

  const [service, setService] = useState<Service | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchService() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(`/api/services/${id}`)

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Послугу не знайдено')
          }
          throw new Error('Помилка завантаження послуги')
        }

        const data: Service = await response.json()
        setService(data)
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

    fetchService()
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center bg-white text-black">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-black"></div>
      </div>
    )
  }

  if (error || !service) {
    return (
      <div className="min-h-screen bg-white px-6 py-8 text-black">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 shadow-sm">
          <h1 className="mb-2 text-3xl font-bold text-red-600">404</h1>
          <p className="mb-4 text-gray-800">{error || 'Послугу не знайдено'}</p>

          <Link
            href="/dashboard/services"
            className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
          >
            ← Назад до списку послуг
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white px-6 py-8 text-black">
      <Link
        href="/dashboard/services"
        className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
      >
        ← Назад до списку
      </Link>

      <div className="mt-4 rounded-xl border border-gray-200 bg-white p-8 shadow-md">
        {/* 🔥 ОНОВЛЕНИЙ БЛОК З КНОПКОЮ РЕДАГУВАННЯ */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-black">{service.name}</h1>
            <p className="mt-2 text-gray-600">ID: {service.id}</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/dashboard/services/${service.id}/edit`}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Редагувати
            </Link>

            <span
              className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                service.available
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {service.available ? 'В наявності' : 'Недоступна'}
            </span>
          </div>
        </div>

        <div className="mb-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Категорія</p>
            <p className="mt-1 text-lg font-semibold text-black">
              {service.category}
            </p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Ціна</p>
            <p className="mt-1 text-lg font-semibold text-black">
              {service.price} грн
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-gray-50 p-4">
          <p className="mb-2 text-sm text-gray-500">Опис</p>
          <p className="text-gray-800">
            {service.description || 'Опис відсутній'}
          </p>
        </div>
      </div>
    </div>
  )
}