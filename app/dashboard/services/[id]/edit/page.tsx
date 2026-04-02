'use client'

import { use, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type Service = {
  _id: string
  name: string
  description: string
  price: number
  category: string
  available: boolean
}

export default function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()

  const [service, setService] = useState<Service | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const formData = new FormData(e.currentTarget)

    const data = {
      name: formData.get('name'),
      category: formData.get('category'),
      price: Number(formData.get('price')),
      description: formData.get('description'),
      available: formData.get('available') === 'on',
    }

    try {
      const response = await fetch(`/api/services/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.errors?.join(', ') || result.error || 'Помилка оновлення'
        )
      }

      router.push(`/dashboard/services/${id}`)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Невідома помилка')
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center bg-white">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-black"></div>
      </div>
    )
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-white px-6 py-8 text-black">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 shadow-sm">
          <h1 className="mb-2 text-3xl font-bold text-red-600">404</h1>
          <p className="mb-4 text-gray-800">
            {error || 'Послугу не знайдено'}
          </p>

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
        href={`/dashboard/services/${id}`}
        className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
      >
        ← Назад до послуги
      </Link>

      <h1 className="mt-4 mb-6 text-3xl font-bold">Редагувати послугу</h1>

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 shadow-sm">
          <p className="font-medium text-red-600">{error}</p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl rounded-xl border border-gray-200 bg-white p-6 shadow-md"
      >
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Назва *
          </label>
          <input
            type="text"
            name="name"
            defaultValue={service.name}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-black outline-none focus:border-black"
          />
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Категорія *
          </label>
          <select
            name="category"
            defaultValue={service.category}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-black outline-none focus:border-black"
          >
            <option value="Техобслуговування">Техобслуговування</option>
            <option value="Діагностика">Діагностика</option>
            <option value="Ремонт">Ремонт</option>
            <option value="Гальмівна система">Гальмівна система</option>
            <option value="Шини та диски">Шини та диски</option>
            <option value="Детейлінг">Детейлінг</option>
            <option value="Інше">Інше</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Ціна (грн) *
          </label>
          <input
            type="number"
            name="price"
            min="1"
            defaultValue={service.price}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-black outline-none focus:border-black"
          />
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Опис
          </label>
          <textarea
            name="description"
            rows={4}
            defaultValue={service.description}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-black outline-none focus:border-black"
          />
        </div>

        <div className="mb-6">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              name="available"
              defaultChecked={service.available}
            />
            В наявності
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-black px-6 py-2 font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? 'Збереження...' : 'Зберегти зміни'}
        </button>
      </form>
    </div>
  )
}