import dbConnect from '@/lib/db'
import Service from '@/lib/models/Service'
import User from '@/lib/models/User'
import Order from '@/lib/models/Order'
import OrderItem from '@/lib/models/OrderItem'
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

async function seedOrder({
  user,
  items,
  status,
  notes = '',
}: {
  user: any
  items: { service: any; quantity: number }[]
  status: string
  notes?: string
}) {
  const totalPrice = items.reduce(
    (sum, item) => sum + item.service.price * item.quantity,
    0
  )

  const order = await Order.create({
    user: user._id,
    totalPrice,
    status,
    notes,
  })

  await OrderItem.insertMany(
    items.map((item) => ({
      order: order._id,
      service: item.service._id,
      quantity: item.quantity,
      priceAtOrder: item.service.price,
    }))
  )

  return order
}

export async function GET() {
  try {
    await dbConnect()

    await OrderItem.deleteMany({})
    await Order.deleteMany({})
    await Service.deleteMany({})
    await User.deleteMany({})

    const services = await Service.create(initialServices)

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
      {
        name: 'Олена',
        email: 'olena@test.com',
        password: hashedPassword,
        role: 'user',
      },
    ])

    const [admin, userOne, userTwo] = users

    const [
      oilChange,
      diagnostics,
      suspension,
      brakes,
      tireService,
      polishing,
    ] = services

    const orders = []

    orders.push(
      await seedOrder({
        user: userOne,
        items: [
          { service: oilChange, quantity: 1 },
          { service: diagnostics, quantity: 1 },
        ],
        status: 'pending',
        notes: 'Клієнт просив швидко',
      })
    )

    orders.push(
      await seedOrder({
        user: userOne,
        items: [{ service: brakes, quantity: 1 }],
        status: 'done',
      })
    )

    orders.push(
      await seedOrder({
        user: userTwo,
        items: [
          { service: suspension, quantity: 1 },
          { service: polishing, quantity: 2 },
        ],
        status: 'in-progress',
        notes: 'Передзвонити після діагностики',
      })
    )

    orders.push(
      await seedOrder({
        user: userTwo,
        items: [{ service: tireService, quantity: 1 }],
        status: 'cancelled',
      })
    )

    orders.push(
      await seedOrder({
        user: admin,
        items: [{ service: diagnostics, quantity: 1 }],
        status: 'done',
      })
    )

    const orderItems = await OrderItem.countDocuments({})

    return Response.json({
      message: 'Seed виконано',
      services: services.length,
      users: users.length,
      orders: orders.length,
      orderItems,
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
        {
          email: 'olena@test.com',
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