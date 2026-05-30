import dbConnect from '@/lib/db'
import Service from '@/lib/models/Service'
import Order from '@/lib/models/Order'

export async function getServiceStats() {
  await dbConnect()

  const services = await Service.find()

  const total = services.length
  const available = services.filter((service) => service.available).length
  const unavailable = total - available
  const categories = [...new Set(services.map((service) => service.category))]

  const avgPrice =
    total > 0
      ? Math.round(
          services.reduce((sum, service) => sum + service.price, 0) / total
        )
      : 0

  return {
    total,
    available,
    unavailable,
    categoriesCount: categories.length,
    avgPrice,
  }
}

export async function getOrderStats() {
  await dbConnect()

  const [total, pending, done] = await Promise.all([
    Order.countDocuments({}),
    Order.countDocuments({ status: 'pending' }),
    Order.countDocuments({ status: 'done' }),
  ])

  return {
    total,
    pending,
    done,
  }
}