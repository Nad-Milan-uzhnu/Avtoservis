import dbConnect from '@/lib/db'
import Service from '@/lib/models/Service'
import { authorize } from "@/lib/authorize";

// GET /api/services
// GET /api/services?category=Ремонт
// GET /api/services?search=заміна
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
  const { session, error } = await authorize("admin");
if (error) return error;
  await dbConnect()

  try {
    const body = await request.json()
    const service = await Service.create(body)

    return Response.json(service, { status: 201 })
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message)
      return Response.json({ errors: messages }, { status: 400 })
    }

    return Response.json(
      { error: 'Помилка сервера' },
      { status: 500 }
    )
  }
}