'use client'

import { useState } from 'react'

type RoleToggleProps = {
  userId: string
  currentRole: 'user' | 'admin'
}

export default function RoleToggle({ userId, currentRole }: RoleToggleProps) {
  const [role, setRole] = useState(currentRole)
  const [loading, setLoading] = useState(false)

  async function handleToggle() {
    setLoading(true)

    const newRole = role === 'admin' ? 'user' : 'admin'

    const res = await fetch(`/api/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        role: newRole,
      }),
    })

    if (res.ok) {
      setRole(newRole)
    }

    setLoading(false)
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className="rounded bg-blue-600 px-3 py-1 text-white"
    >
      {loading
        ? 'Збереження...'
        : role === 'admin'
        ? 'Зробити user'
        : 'Зробити admin'}
    </button>
  )
}