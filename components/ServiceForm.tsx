'use client'

import { useState } from 'react'
import Link from 'next/link'

const CATEGORIES = [
  'Техобслуговування',
  'Діагностика',
  'Ремонт',
  'Гальмівна система',
  'Шини та диски',
  'Детейлінг',
  'Інше',
]

export type ServiceFormData = {
  name: string
  category: string
  price: number
  description: string
  available: boolean
}

type Props = {
  initialData?: Partial<ServiceFormData>
  onSubmit: (data: ServiceFormData) => Promise<void> | void
  submitLabel?: string
  isSubmitting: boolean
  error: string | null
  cancelHref?: string
}

export default function ServiceForm({
  initialData,
  onSubmit,
  submitLabel = 'Зберегти',
  isSubmitting,
  error,
  cancelHref = '/dashboard/services',
}: Props) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    category: initialData?.category || '',
    price: initialData?.price ?? 0,
    description: initialData?.description || '',
    available: initialData?.available ?? true,
  })

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const target = e.target
    const { name, value } = target

    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        [name]: target.checked,
      }))
      return
    }

    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? Number(value) : value,
    }))
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    onSubmit({
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      description: formData.description,
      available: formData.available,
    })
  }

  return (
    <>
      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Назва *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Категорія *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black outline-none focus:border-black"
            >
              <option value="">Оберіть категорію</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Ціна (грн) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="1"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black outline-none focus:border-black"
            />
          </div>

          <div className="flex items-end">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                name="available"
                checked={formData.available}
                onChange={handleChange}
              />
              В наявності
            </label>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Опис
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black outline-none focus:border-black"
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-black px-6 py-3 font-medium text-white hover:bg-gray-800 disabled:opacity-50"
          >
            {isSubmitting ? 'Збереження...' : submitLabel}
          </button>

          <Link
            href={cancelHref}
            className="inline-block rounded-lg bg-gray-300 px-6 py-3 font-medium text-gray-800 hover:bg-gray-400"
          >
            Скасувати
          </Link>
        </div>
      </form>
    </>
  )
}