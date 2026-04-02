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

const Service: Model<IService> =
  models.Service || model<IService>('Service', serviceSchema)

export default Service