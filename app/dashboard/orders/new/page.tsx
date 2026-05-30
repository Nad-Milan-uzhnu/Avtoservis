'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import OrderForm from '@/components/OrderForm'

export default function NewOrderPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(data: any) {
    setSubmitting(true)
    setError('')

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    const body = await res.json().catch(() => ({}))

    setSubmitting(false)

    if (!res.ok) {
      setError(body.errors?.join(', ') || body.error || 'Помилка створення')
      return
    }

    router.push('/dashboard/orders')
    router.refresh()
  }

  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold text-black">
        Нове замовлення
      </h1>

      <OrderForm
        onSubmit={handleSubmit}
        isSubmitting={submitting}
        error={error}
      />
    </div>
  )
}