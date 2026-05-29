import dbConnect from '@/lib/db'
import Service from '@/lib/models/Service'
import { authorize } from '@/lib/authorize'

// GET /api/services/:id
export async function GET(request, { params }) {
  await dbConnect()
  const { id } = await params

  try {
    const service = await Service.findById(id)

    if (!service) {
      return Response.json(
        { error: 'Послугу не знайдено' },
        { status: 404 }
      )
    }

    return Response.json(service)
  } catch (error) {
    return Response.json(
      { error: 'Невалідний ID' },
      { status: 400 }
    )
  }
}

// PUT /api/services/:id
export async function PUT(request, { params }) {
  const { session, error } = await authorize("admin")
  if (error) return error

  await dbConnect()
  const { id } = await params

  try {
    const body = await request.json()

    const service = await Service.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    })

    if (!service) {
      return Response.json(
        { error: 'Послугу не знайдено' },
        { status: 404 }
      )
    }

    return Response.json(service)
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

// DELETE /api/services/:id
export async function DELETE(request, { params }) {
  const { session, error } = await authorize("admin")
  if (error) return error

  await dbConnect()
  const { id } = await params

  try {
    const service = await Service.findByIdAndDelete(id)

    if (!service) {
      return Response.json(
        { error: 'Послугу не знайдено' },
        { status: 404 }
      )
    }

    return Response.json({
      message: `Послугу "${service.name}" видалено`,
    })
  } catch (error) {
    return Response.json(
      { error: 'Невалідний ID' },
      { status: 400 }
    )
  }
}