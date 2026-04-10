import dbConnect from '@/lib/db'
import User from '@/lib/models/User'
import bcrypt from 'bcryptjs'

// POST /api/auth/register
export async function POST(request) {
  await dbConnect()

  try {
    const body = await request.json()
    const { name, email, password } = body

    // перевірка полів
    if (!name || !email || !password) {
      return Response.json(
        { error: 'Всі поля обовʼязкові' },
        { status: 400 }
      )
    }

    // перевірка чи існує користувач
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return Response.json(
        { error: 'Користувач з таким email вже існує' },
        { status: 400 }
      )
    }

    // хешування пароля
    const hashedPassword = await bcrypt.hash(password, 10)

    // створення користувача
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    })

    return Response.json(
      {
        message: 'Користувача створено',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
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