'use client'

import { useEffect, useState } from 'react'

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

type OrderFormProps = {
  onSubmit: (data: {
    items: OrderItem[]
    notes: string
  }) => void
  isSubmitting: boolean
  error: string
}

export default function OrderForm({
  onSubmit,
  isSubmitting,
  error,
}: OrderFormProps) {
  const [services, setServices] = useState<Service[]>([])
  const [items, setItems] = useState<OrderItem[]>([
    { service: '', quantity: 1 },
  ])
  const [notes, setNotes] = useState('')

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        setServices(data.services || [])
      })
  }, [])

  function addItem() {
    setItems([...items, { service: '', quantity: 1 }])
  }

  function removeItem(index: number) {
    if (items.length === 1) return
    setItems(items.filter((_, i) => i !== index))
  }

  function updateItem(index: number, patch: Partial<OrderItem>) {
    setItems(
      items.map((item, i) =>
        i === index ? { ...item, ...patch } : item
      )
    )
  }

  const totalPrice = items.reduce((sum, item) => {
    const service = services.find((s) => s._id === item.service)
    if (!service) return sum
    return sum + service.price * item.quantity
  }, 0)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    onSubmit({
      items: items.map((item) => ({
        service: item.service,
        quantity: Number(item.quantity),
      })),
      notes,
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded bg-white p-6 text-black shadow"
    >
      {error && (
        <div className="rounded bg-red-100 p-3 text-red-700">
          {error}
        </div>
      )}

      <h2 className="text-xl font-bold">Послуги в замовленні</h2>

      {items.map((item, index) => (
        <div key={index} className="flex gap-3">
          <select
            value={item.service}
            onChange={(e) =>
              updateItem(index, { service: e.target.value })
            }
            required
            className="flex-1 rounded border p-2"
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

          <input
            type="number"
            min={1}
            max={20}
            value={item.quantity}
            onChange={(e) =>
              updateItem(index, {
                quantity: Number(e.target.value),
              })
            }
            className="w-24 rounded border p-2"
          />

          <button
            type="button"
            onClick={() => removeItem(index)}
            className="rounded bg-red-600 px-3 text-white"
          >
            ×
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="rounded bg-gray-700 px-4 py-2 text-white"
      >
        + Додати послугу
      </button>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Коментар"
        className="w-full rounded border p-2"
      />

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