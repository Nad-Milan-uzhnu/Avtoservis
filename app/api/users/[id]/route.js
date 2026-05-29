import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import { authorize } from '@/lib/authorize'
import { updateRoleSchema } from '@/lib/validations/user'

export async function PUT(request, { params }) {
  const { session, error } = await authorize("admin")
  if (error) return error

  await dbConnect()
  const { id } = await params

  try {
    const data = await request.json()

const result = updateRoleSchema.safeParse(data)

if (!result.success) {
  const messages = result.error.errors.map((e) => e.message)

  return Response.json(
    { error: messages.join(', ') },
    { status: 400 }
  )
}

const { role } = result.data

    if (id === session.user.id) {
      return Response.json(
        { error: "Не можна змінити власну роль" },
        { status: 400 }
      )
    }

    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true }
    ).select("-password")

    return Response.json(user)
  } catch (error) {
    return Response.json({ error: "Помилка сервера" }, { status: 500 })
  }
}