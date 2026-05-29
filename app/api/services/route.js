import dbConnect from '@/lib/db'
import Service from '@/lib/models/Service'
import { authorize } from '@/lib/authorize'
import { createServiceSchema } from '@/lib/validations/service'
import { sanitizeObject } from '@/lib/sanitize'

// GET /api/services
export async function GET(request) {
  await dbConnect()

  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const search = searchParams.get('search')

  const filter = {}

  if (category && category !== 'Всі') {
    filter.category = category
  }

  if (search) {
    filter.name = { $regex: search, $options: 'i' }
  }

  const services = await Service.find(filter).sort({ createdAt: -1 })

  return Response.json({
    count: services.length,
    services,
  })
}

// POST /api/services
export async function POST(request) {
  const { session, error } = await authorize('admin')
  if (error) return error

  await dbConnect()

  try {
    const body = await request.json()

    const result = createServiceSchema.safeParse(body)

    if (!result.success) {
      const messages = result.error.errors.map((e) => e.message)
      return Response.json({ errors: messages }, { status: 400 })
    }

    const sanitized = sanitizeObject(result.data)

const service = await Service.create(sanitized)

    return Response.json(service, { status: 201 })
  } catch (error) {
    return Response.json(
      { error: 'Помилка сервера' },
      { status: 500 }
    )
  }
}