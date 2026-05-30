type OrderStatus = 'pending' | 'in-progress' | 'done' | 'cancelled'

type OrderStatusBadgeProps = {
  status: OrderStatus | string
}

const STATUS_CONFIG: Record<string, { label: string; classes: string }> = {
  pending: {
    label: 'Очікує',
    classes: 'bg-yellow-100 text-yellow-800',
  },
  'in-progress': {
    label: 'В роботі',
    classes: 'bg-blue-100 text-blue-800',
  },
  done: {
    label: 'Виконано',
    classes: 'bg-green-100 text-green-800',
  },
  cancelled: {
    label: 'Скасовано',
    classes: 'bg-red-100 text-red-700',
  },
}

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const cfg = STATUS_CONFIG[status] || {
    label: status,
    classes: 'bg-gray-100 text-gray-700',
  }

  return (
    <span
      className={`inline-block rounded px-2 py-1 text-xs font-semibold ${cfg.classes}`}
    >
      {cfg.label}
    </span>
  )
}