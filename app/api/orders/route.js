import dbConnect from '@/lib/db'
import Order from '@/lib/models/Order'
import OrderItem from '@/lib/models/OrderItem'
import Service from '@/lib/models/Service'
import User from '@/lib/models/User'
import { authorize } from '@/lib/authorize'
import { createOrderSchema } from '@/lib/validations/order'
import { sanitizeObject } from '@/lib/sanitize'

void [User, Service, OrderItem]

export async function GET(request) {
  const { session, error } = await authorize()
  if (error) return error

  await dbConnect()

  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')
  const service = searchParams.get('service')

  const filter =
    session.user.role === 'admin'
      ? {}
      : { user: session.user.id }

  if (status) filter.status = status

  if (service) {
    const orderIds = await OrderItem.find({ service }).distinct('order')
    filter._id = { $in: orderIds }
  }

  const orders = await Order.find(filter)
    .populate({ path: 'user', select: 'name email role' })
    .populate({
      path: 'items',
      populate: {
        path: 'service',
        select: 'name price category',
      },
    })
    .sort({ createdAt: -1 })

  return Response.json(orders)
}

export async function POST(request) {
  const { session, error } = await authorize()
  if (error) return error

  await dbConnect()

  let createdOrderId = null

  try {
    const data = await request.json()

    const result = createOrderSchema.safeParse(data)

    if (!result.success) {
      const messages = result.error.errors.map((e) => e.message)
      return Response.json({ errors: messages }, { status: 400 })
    }

    const sanitized = sanitizeObject(result.data)

    let orderUserId = session.user.id

    if (session.user.role === 'admin' && sanitized.user) {
      const targetUser = await User.findById(sanitized.user)

      if (!targetUser) {
        return Response.json(
          { error: 'Користувача не знайдено' },
          { status: 404 }
        )
      }

      orderUserId = targetUser._id
    }

    const serviceIds = sanitized.items.map((item) => item.service)
    const services = await Service.find({ _id: { $in: serviceIds } })

    const serviceById = new Map(
      services.map((service) => [service._id.toString(), service])
    )

    for (const item of sanitized.items) {
      const service = serviceById.get(item.service)

      if (!service) {
        return Response.json(
          { error: `Послугу не знайдено: ${item.service}` },
          { status: 404 }
        )
      }

      if (!service.available) {
        return Response.json(
          { error: `Послуга зараз недоступна: ${service.name}` },
          { status: 409 }
        )
      }
    }

    const totalPrice = sanitized.items.reduce((sum, item) => {
      const service = serviceById.get(item.service)
      return sum + service.price * item.quantity
    }, 0)

    const order = await Order.create({
      user: orderUserId,
      totalPrice,
      notes: sanitized.notes,
    })

    createdOrderId = order._id

    const itemsToCreate = sanitized.items.map((item) => {
      const service = serviceById.get(item.service)

      return {
        order: order._id,
        service: service._id,
        quantity: item.quantity,
        priceAtOrder: service.price,
      }
    })

    await OrderItem.insertMany(itemsToCreate)

    const populated = await Order.findById(order._id)
      .populate({ path: 'user', select: 'name email role' })
      .populate({
        path: 'items',
        populate: {
          path: 'service',
          select: 'name price category',
        },
      })

    return Response.json(populated, { status: 201 })
    } catch (error) {
    console.error('ORDER CREATE ERROR:', error)

    if (createdOrderId) {
      await Order.deleteOne({ _id: createdOrderId })
    }

    return Response.json(
      {
        error: error instanceof Error ? error.message : 'Помилка сервера',
      },
      { status: 500 }
    )
  }
}