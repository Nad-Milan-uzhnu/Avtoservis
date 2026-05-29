import dbConnect from '@/lib/db'
import Service from '@/lib/models/Service'
import User from '@/lib/models/User'
import bcrypt from 'bcryptjs'

const initialServices = [
  {
    name: 'Заміна мастила',
    description: 'Швидка заміна моторного мастила та фільтрів.',
    price: 1200,
    category: 'Техобслуговування',
    available: true,
  },
  {
    name: 'Діагностика двигуна',
    description: 'Комп’ютерна перевірка стану двигуна та основних систем авто.',
    price: 800,
    category: 'Діагностика',
    available: true,
  },
  {
    name: 'Ремонт підвіски',
    description: 'Перевірка та ремонт елементів підвіски автомобіля.',
    price: 2500,
    category: 'Ремонт',
    available: true,
  },
  {
    name: 'Заміна гальмівних колодок',
    description: 'Заміна передніх або задніх гальмівних колодок.',
    price: 1600,
    category: 'Гальмівна система',
    available: true,
  },
  {
    name: 'Шиномонтаж',
    description: 'Монтаж, балансування та перевірка коліс.',
    price: 1000,
    category: 'Шини та диски',
    available: false,
  },
  {
    name: 'Полірування фар',
    description: 'Відновлення прозорості та блиску фар.',
    price: 700,
    category: 'Детейлінг',
    available: true,
  },
]

export async function GET() {
  try {
    await dbConnect()

    await Service.deleteMany({})
    const services = await Service.create(initialServices)

    await User.deleteMany({})

    const hashedPassword = await bcrypt.hash('password123', 10)

    const users = await User.create([
      {
        name: 'Адміністратор',
        email: 'admin@test.com',
        password: hashedPassword,
        role: 'admin',
      },
      {
        name: 'Користувач',
        email: 'user@test.com',
        password: hashedPassword,
        role: 'user',
      },
    ])

    return Response.json({
      message: 'Seed виконано',
      services: services.length,
      users: users.length,
      testAccounts: [
        {
          email: 'admin@test.com',
          password: 'password123',
          role: 'admin',
        },
        {
          email: 'user@test.com',
          password: 'password123',
          role: 'user',
        },
      ],
    })
  } catch (error) {
    return Response.json(
      {
        error: error instanceof Error ? error.message : 'Невідома помилка',
      },
      { status: 500 }
    )
  }
}