export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="mx-auto mb-4 h-32 w-32 animate-spin rounded-full border-b-4 border-blue-600"></div>
        <p className="text-xl text-gray-600">Завантаження...</p>
      </div>
    </div>
  )
}