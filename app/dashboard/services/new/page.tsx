'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function NewServicePage() {
  const router = useRouter()

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
      const response = await fetch('/api/services', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.errors?.join(', ') || result.error || 'Помилка створення послуги'
        )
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

  return (
    <div className="min-h-screen bg-white px-6 py-8 text-black">
      <Link
        href="/dashboard/services"
        className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
      >
        ← Назад до списку
      </Link>

      <h1 className="mt-4 mb-6 text-3xl font-bold text-black">
        Додати послугу
      </h1>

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
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-black outline-none focus:border-black"
          />
        </div>

        <div className="mb-6">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" name="available" defaultChecked />
            В наявності
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-black px-6 py-2 font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? 'Збереження...' : 'Створити послугу'}
        </button>
      </form>
    </div>
  )
}