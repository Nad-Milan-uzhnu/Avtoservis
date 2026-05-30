import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import dbConnect from '@/lib/db'
import Order from '@/lib/models/Order'
import OrderItem from '@/lib/models/OrderItem'
import Service from '@/lib/models/Service'
import User from '@/lib/models/User'
import OrderStatusBadge from '@/components/OrderStatusBadge'
import OrderActions from '@/components/OrderActions'

void [OrderItem, Service, User]

export default async function OrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session: any = await getServerSession(authOptions as any)

  if (!session) {
    redirect('/login')
  }

  const { id } = await params

  await dbConnect()

  const order: any = await Order.findById(id)
    .populate({ path: 'user', select: 'name email role' })
    .populate({
      path: 'items',
      populate: {
        path: 'service',
        select: 'name price category description',
      },
    })
    .lean()

  if (!order) {
    notFound()
  }

  const serializedOrder = JSON.parse(JSON.stringify(order))

  return (
    <div className="max-w-4xl text-black">
      <Link
        href="/dashboard/orders"
        className="mb-4 inline-block text-blue-600 hover:underline"
      >
        ← Назад до замовлень
      </Link>

      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Замовлення #{serializedOrder._id.toString().slice(-6)}
        </h1>

        <OrderStatusBadge status={serializedOrder.status} />
      </div>

      <div className="mb-6 rounded bg-white p-6 shadow">
        <p>
          <strong>Користувач:</strong> {serializedOrder.user?.name}
        </p>
        <p>
          <strong>Email:</strong> {serializedOrder.user?.email}
        </p>
        <p>
          <strong>Сума:</strong> {serializedOrder.totalPrice} грн
        </p>
        <p>
          <strong>Коментар:</strong> {serializedOrder.notes || '—'}
        </p>
        <p>
          <strong>Дата:</strong>{' '}
          {new Date(serializedOrder.createdAt).toLocaleString('uk-UA')}
        </p>
      </div>

      <div className="mb-6">
        <OrderActions
          order={serializedOrder}
          role={session.user.role}
          currentUserId={session.user.id}
        />
      </div>

      <div className="rounded bg-white shadow">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="p-3 text-left">Послуга</th>
              <th className="p-3 text-left">Категорія</th>
              <th className="p-3 text-left">Ціна</th>
              <th className="p-3 text-left">К-сть</th>
              <th className="p-3 text-left">Разом</th>
            </tr>
          </thead>

          <tbody>
            {(serializedOrder.items || []).map((item: any) => (
              <tr key={item._id.toString()} className="border-b">
                <td className="p-3">
                  {item.service?.name || 'Послугу видалено'}
                </td>
                <td className="p-3">
                  {item.service?.category || '—'}
                </td>
                <td className="p-3">
                  {item.priceAtOrder} грн
                </td>
                <td className="p-3">
                  {item.quantity}
                </td>
                <td className="p-3 font-bold">
                  {item.priceAtOrder * item.quantity} грн
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}