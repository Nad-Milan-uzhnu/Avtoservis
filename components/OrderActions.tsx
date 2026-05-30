'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type OrderActionsProps = {
  order: any
  role: string
  currentUserId: string
}

export default function OrderActions({
  order,
  role,
  currentUserId,
}: OrderActionsProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const isAdmin = role === 'admin'
  const isOwner =
    (order.user?._id || order.user || '').toString() === currentUserId

  const canCancel = isOwner && order.status === 'pending'

  async function handleDelete() {
    if (!confirm('Видалити замовлення?')) return

    setLoading(true)

    const res = await fetch(`/api/orders/${order._id}`, {
      method: 'DELETE',
    })

    setLoading(false)

    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      setError(data.error || 'Помилка видалення')
      return
    }

    router.push('/dashboard/orders')
    router.refresh()
  }

  async function handleCancel() {
    if (!confirm('Скасувати замовлення?')) return

    setLoading(true)

    const res = await fetch(`/api/orders/${order._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: 'cancelled',
      }),
    })

    setLoading(false)

    if (!res.ok) {
      const data = await res.json().catch(() => ({}))
      setError(data.errors?.[0] || data.error || 'Помилка скасування')
      return
    }

    router.refresh()
  }

  return (
    <div>
      {error && (
        <div className="mb-3 rounded bg-red-100 p-3 text-red-700">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        {isAdmin && (
          <>
            <Link
              href={`/dashboard/orders/${order._id}/edit`}
              className="rounded bg-blue-600 px-4 py-2 text-white"
            >
              Редагувати
            </Link>

            <button
              onClick={handleDelete}
              disabled={loading}
              className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
            >
              Видалити
            </button>
          </>
        )}

        {!isAdmin && canCancel && (
          <button
            onClick={handleCancel}
            disabled={loading}
            className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
          >
            Скасувати
          </button>
        )}
      </div>
    </div>
  )
}