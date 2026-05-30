'use client'

import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { createServiceSchema } from '@/lib/validations/service'
import FormField from '@/components/forms/FormField'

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
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ServiceFormData>({
    resolver: zodResolver(createServiceSchema as any),
    defaultValues: {
      name: initialData?.name || '',
      category: initialData?.category || '',
      price: initialData?.price ?? 0,
      description: initialData?.description || '',
      available: initialData?.available ?? true,
    },
  })

  function submit(data: ServiceFormData) {
    onSubmit({
      name: data.name,
      category: data.category,
      price: Number(data.price),
      description: data.description,
      available: data.available,
    })
  }

  return (
    <>
      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(submit as any)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormField label="Назва" required error={errors.name?.message}>
            <input
              type="text"
              {...register('name')}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black outline-none focus:border-black"
            />
          </FormField>

          <FormField label="Категорія" required error={errors.category?.message}>
            <select
              {...register('category')}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black outline-none focus:border-black"
            >
              <option value="">Оберіть категорію</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Ціна (грн)" required error={errors.price?.message}>
            <input
              type="number"
              min="1"
              {...register('price', { valueAsNumber: true })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black outline-none focus:border-black"
            />
          </FormField>

          <div className="flex items-end">
            <FormField>
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  {...register('available')}
                />
                В наявності
              </label>
            </FormField>
          </div>
        </div>

        <FormField label="Опис" error={errors.description?.message}>
          <textarea
            rows={4}
            {...register('description')}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-black outline-none focus:border-black"
          />
        </FormField>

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