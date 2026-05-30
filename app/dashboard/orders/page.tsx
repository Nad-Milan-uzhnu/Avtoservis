import dbConnect from '@/lib/db'
import Order from '@/lib/models/Order'
import OrderItem from '@/lib/models/OrderItem'
import Service from '@/lib/models/Service'
import User from '@/lib/models/User'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import OrderStatusBadge from '@/components/OrderStatusBadge'

void [OrderItem, Service, User]

export default async function OrdersPage() {
  const session: any = await getServerSession(authOptions as any)

  if (!session) {
    redirect('/login')
  }

  await dbConnect()

  const filter =
    session.user.role === 'admin'
      ? {}
      : { user: session.user.id }

  const orders = await Order.find(filter)
    .populate({
      path: 'user',
      select: 'name email',
    })
    .populate({
      path: 'items',
      populate: {
        path: 'service',
        select: 'name',
      },
    })
    .sort({ createdAt: -1 })
    .lean()

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
  <h1 className="text-3xl font-bold">
    Замовлення
  </h1>

  <a
    href="/dashboard/orders/new"
    className="rounded bg-blue-600 px-4 py-2 text-white"
  >
    + Нове замовлення
  </a>
</div>

      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-3 text-left">Користувач</th>
              <th className="p-3 text-left">Сума</th>
              <th className="p-3 text-left">Статус</th>
              <th className="p-3 text-left">Дата</th>
              <th className="p-3 text-left">Дії</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order: any) => (
              <tr
                key={order._id.toString()}
                className="border-b"
              >
                <td className="p-3">
                  {order.user?.name || 'Невідомо'}
                </td>

                <td className="p-3">
                  {order.totalPrice} грн
                </td>

                <td className="p-3">
                  <OrderStatusBadge status={order.status} />
                </td>

                <td className="p-3">
                  {new Date(order.createdAt).toLocaleDateString('uk-UA')}
                </td>
                <td className="p-3">
  <a
    href={`/dashboard/orders/${order._id.toString()}`}
    className="text-blue-600 hover:underline"
  >
    Переглянути
  </a>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}