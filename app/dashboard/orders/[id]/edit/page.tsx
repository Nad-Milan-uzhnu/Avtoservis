'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

const STATUSES = [
  { value: 'pending', label: 'Очікує' },
  { value: 'in-progress', label: 'В роботі' },
  { value: 'done', label: 'Виконано' },
  { value: 'cancelled', label: 'Скасовано' },
]

export default function EditOrderPage() {
  const router = useRouter()
  const params = useParams()

  const [status, setStatus] = useState('pending')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`/api/orders/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error)
          setLoading(false)
          return
        }

        setStatus(data.status)
        setNotes(data.notes || '')
        setLoading(false)
      })
  }, [params.id])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setSaving(true)
    setError('')

    const res = await fetch(`/api/orders/${params.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status,
        notes,
      }),
    })

    const body = await res.json().catch(() => ({}))

    setSaving(false)

    if (!res.ok) {
      setError(body.errors?.join(', ') || body.error || 'Помилка збереження')
      return
    }

    router.push(`/dashboard/orders/${params.id}`)
    router.refresh()
  }

  if (loading) {
    return <div className="text-black">Завантаження...</div>
  }

  return (
    <div className="max-w-xl text-black">
      <Link
        href={`/dashboard/orders/${params.id}`}
        className="mb-4 inline-block text-blue-600 hover:underline"
      >
        ← Назад до замовлення
      </Link>

      <h1 className="mb-6 text-3xl font-bold">
        Редагування замовлення
      </h1>

      {error && (
        <div className="mb-4 rounded bg-red-100 p-3 text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded bg-white p-6 shadow"
      >
        <div>
          <label className="mb-2 block font-bold">Статус</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded border p-2"
          >
            {STATUSES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block font-bold">Коментар</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded border p-2"
            rows={4}
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded bg-blue-600 px-5 py-2 text-white disabled:opacity-50"
        >
          {saving ? 'Збереження...' : 'Зберегти'}
        </button>
      </form>
    </div>
  )
}