'use client'

import { use, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type Service = {
  id: number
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
        const response = await fetch(`/api/services/${id}`)

        if (!response.ok) {
          throw new Error('Послугу не знайдено')
        }

        const data = await response.json()
        setService(data)
      } catch (err) {
        setError('Помилка завантаження')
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

      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error || 'Помилка оновлення')
      }

      router.push('/dashboard/services')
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
    return <div className="p-6 text-red-600">Послугу не знайдено</div>
  }

  return (
    <div className="min-h-screen bg-white px-6 py-8 text-black">
      <Link
        href="/dashboard/services"
        className="text-blue-600 hover:underline"
      >
        ← Назад
      </Link>

      <h1 className="mt-4 mb-6 text-3xl font-bold">
        Редагувати послугу
      </h1>

      {error && (
        <div className="mb-4 rounded bg-red-50 p-3 text-red-600">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="max-w-xl rounded-xl border p-6 shadow"
      >
        <div className="mb-4">
          <label className="block mb-1">Назва *</label>
          <input
            name="name"
            defaultValue={service.name}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Категорія *</label>
          <input
            name="category"
            defaultValue={service.category}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Ціна *</label>
          <input
            type="number"
            name="price"
            defaultValue={service.price}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Опис</label>
          <textarea
            name="description"
            defaultValue={service.description}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div className="mb-6">
          <label className="flex gap-2">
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
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 disabled:opacity-50"
        >
          {saving ? 'Збереження...' : 'Зберегти'}
        </button>
      </form>
    </div>
  )
}