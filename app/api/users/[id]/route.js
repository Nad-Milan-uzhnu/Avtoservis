import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import { authorize } from '@/lib/authorize'

export async function PUT(request, { params }) {
  const { session, error } = await authorize("admin")
  if (error) return error

  await dbConnect()
  const { id } = await params

  try {
    const { role } = await request.json()

    if (!["user", "admin"].includes(role)) {
      return Response.json({ error: "Невірна роль" }, { status: 400 })
    }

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