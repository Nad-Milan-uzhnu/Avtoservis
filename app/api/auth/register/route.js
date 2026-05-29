import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import bcrypt from 'bcryptjs'
import { registerSchema } from '@/lib/validations/user'
import { stripHtml } from '@/lib/sanitize'

// POST /api/auth/register
export async function POST(request) {
  await dbConnect()

  try {
    const body = await request.json()

    const result = registerSchema.safeParse(body)

    if (!result.success) {
      const messages = result.error.errors.map((e) => e.message)

      return Response.json(
        { error: messages.join(', ') },
        { status: 400 }
      )
    }

    const { email, password } = result.data
    const name = stripHtml(result.data.name)

    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return Response.json(
        { error: 'Користувач з таким email вже існує' },
        { status: 409 }
      )
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'user',
    })

    return Response.json(
      {
        message: 'Користувача створено',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    return Response.json(
      { error: 'Помилка сервера' },
      { status: 500 }
    )
  }
}