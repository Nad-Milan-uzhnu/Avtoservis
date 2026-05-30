'use client'

import { useEffect, useMemo, useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import { createOrderSchema } from '@/lib/validations/order'
import FormField from '@/components/forms/FormField'

type Service = {
  _id: string
  name: string
  price: number
  category: string
  available: boolean
}

type OrderItem = {
  service: string
  quantity: number
}

type OrderFormData = {
  items: OrderItem[]
  notes: string
}

type OrderFormProps = {
  onSubmit: (data: OrderFormData) => void
  isSubmitting: boolean
  error: string
}

export default function OrderForm({
  onSubmit,
  isSubmitting,
  error,
}: OrderFormProps) {
  const [services, setServices] = useState<Service[]>([])

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<OrderFormData>({
    resolver: zodResolver(createOrderSchema as any),
    defaultValues: {
      items: [{ service: '', quantity: 1 }],
      notes: '',
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  })

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        setServices(data.services || [])
      })
      .catch(() => {
        toast.error('Не вдалося завантажити послуги')
      })
  }, [])

  const servicesById = useMemo(() => {
    const map = new Map<string, Service>()
    services.forEach((service) => map.set(service._id, service))
    return map
  }, [services])

  const watchedItems = watch('items')

  const totalPrice = useMemo(() => {
    return (watchedItems || []).reduce((sum, item) => {
      const service = servicesById.get(item?.service)
      if (!service) return sum
      return sum + service.price * Number(item?.quantity || 0)
    }, 0)
  }, [watchedItems, servicesById])

  function submit(data: OrderFormData) {
    onSubmit({
      items: data.items.map((item) => ({
        service: item.service,
        quantity: Number(item.quantity),
      })),
      notes: data.notes,
    })
  }

  return (
    <form
      onSubmit={handleSubmit(submit as any)}
      className="space-y-5 rounded bg-white p-6 text-black shadow"
    >
      {error && (
        <div className="rounded bg-red-100 p-3 text-red-700">
          {error}
        </div>
      )}

      <h2 className="text-xl font-bold">Послуги в замовленні</h2>

      <div className="space-y-3">
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-3 items-start">
            <div className="flex-1">
              <select
                {...register(`items.${index}.service`)}
                className="w-full rounded border p-2"
              >
                <option value="">Оберіть послугу</option>

                {services
                  .filter((service) => service.available)
                  .map((service) => (
                    <option key={service._id} value={service._id}>
                      {service.name} — {service.price} грн
                    </option>
                  ))}
              </select>

              {errors.items?.[index]?.service && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.items[index]?.service?.message}
                </p>
              )}
            </div>

            <div>
              <input
                type="number"
                min={1}
                max={20}
                {...register(`items.${index}.quantity`, {
                  valueAsNumber: true,
                })}
                className="w-24 rounded border p-2"
              />

              {errors.items?.[index]?.quantity && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.items[index]?.quantity?.message}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
              className="rounded bg-red-600 px-3 py-2 text-white disabled:bg-gray-300"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => append({ service: '', quantity: 1 })}
        className="rounded bg-gray-700 px-4 py-2 text-white"
      >
        + Додати послугу
      </button>

      <FormField label="Коментар" error={errors.notes?.message}>
        <textarea
          placeholder="Коментар"
          {...register('notes')}
          className="w-full rounded border p-2"
        />
      </FormField>

      <div className="text-lg font-bold">
        Разом: {totalPrice} грн
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
      >
        {isSubmitting ? 'Створення...' : 'Створити замовлення'}
      </button>
    </form>
  )
}