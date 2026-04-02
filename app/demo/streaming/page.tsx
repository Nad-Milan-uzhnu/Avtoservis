import { Suspense } from 'react'

async function FastBlock() {
  await new Promise((resolve) => setTimeout(resolve, 500))

  return (
    <div className="rounded bg-green-100 p-4">
      Швидкий блок (0.5 сек)
    </div>
  )
}

async function SlowBlock() {
  await new Promise((resolve) => setTimeout(resolve, 3000))

  return (
    <div className="rounded bg-blue-100 p-4">
      Повільний блок (3 сек)
    </div>
  )
}

export default function StreamingPage() {
  return (
    <div className="container mx-auto space-y-6 px-4 py-8">
      <h1 className="text-3xl font-bold">Streaming Demo</h1>

      <Suspense fallback={<div>Завантаження швидкого...</div>}>
        <FastBlock />
      </Suspense>

      <Suspense fallback={<div>Завантаження повільного...</div>}>
        <SlowBlock />
      </Suspense>
    </div>
  )
}