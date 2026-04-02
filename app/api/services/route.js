import { NextResponse } from 'next/server'
import { services, addService } from '@/lib/services'

// GET /api/services — список послуг (з фільтрацією)
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const search = searchParams.get('search')

  let result = [...services]

  // Фільтр по категорії
  if (category && category !== 'Всі') {
    result = result.filter(service => service.category === category)
  }

  // Пошук по назві
  if (search) {
    result = result.filter(service =>
      service.name.toLowerCase().includes(search.toLowerCase())
    )
  }

  return NextResponse.json(result)
}

// POST /api/services — створення нової послуги
export async function POST(request) {
  try {
    const body = await request.json()

    // Валідація
    if (!body.name || !body.category || !body.price) {
      return NextResponse.json(
        { error: 'Поля name, category та price є обовʼязковими' },
        { status: 400 }
      )
    }

    if (typeof body.price !== 'number' || body.price <= 0) {
      return NextResponse.json(
        { error: 'Ціна має бути додатнім числом' },
        { status: 400 }
      )
    }

    const newService = addService(body)

    return NextResponse.json(newService, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Невалідний JSON' },
      { status: 400 }
    )
  }
}