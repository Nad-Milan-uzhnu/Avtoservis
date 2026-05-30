import mongoose, { Schema, models, model, Model } from 'mongoose'

export interface IService {
  name: string
  description: string
  price: number
  category: string
  available: boolean
  createdAt?: Date
  updatedAt?: Date
}

const serviceSchema = new Schema<IService>(
  {
    name: {
      type: String,
      required: [true, 'Назва послуги обов’язкова'],
      trim: true,
      maxlength: [100, 'Назва не може бути довшою за 100 символів'],
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Ціна обов’язкова'],
      min: [0, 'Ціна не може бути від’ємною'],
    },
    category: {
      type: String,
      required: [true, 'Категорія обов’язкова'],
      enum: [
        'Техобслуговування',
        'Діагностика',
        'Ремонт',
        'Гальмівна система',
        'Шини та диски',
        'Детейлінг',
        'Інше',
      ],
      default: 'Інше',
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

serviceSchema.pre('findOneAndDelete', async function (next) {
  const doc = await this.model.findOne(this.getFilter())

  if (doc) {
    const OrderItem = mongoose.models.OrderItem
    const Order = mongoose.models.Order

    if (OrderItem && Order) {
      const affectedOrders = await OrderItem.find({
        service: doc._id,
      }).distinct('order')

      await OrderItem.deleteMany({
        service: doc._id,
      })

      for (const orderId of affectedOrders) {
        const left = await OrderItem.countDocuments({
          order: orderId,
        })

        if (left === 0) {
          await Order.deleteOne({
            _id: orderId,
          })
        }
      }
    }
  }

  next()
})

const Service: Model<IService> =
  models.Service || model<IService>('Service', serviceSchema)

export default Service