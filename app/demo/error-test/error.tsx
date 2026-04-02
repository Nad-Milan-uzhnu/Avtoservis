'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  useEffect(() => {
    console.error('Error caught:', error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="bg-white p-8 rounded shadow text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-2">
          Виникла помилка
        </h2>
        <p className="mb-4">{error.message}</p>

        <button
          onClick={reset}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Спробувати знову
        </button>
      </div>
    </div>
  )
}