import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['pending', 'in-progress', 'done', 'cancelled'],
      default: 'pending',
      index: true,
    },
    notes: {
      type: String,
      maxlength: 300,
      default: '',
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
)

orderSchema.index({ user: 1, createdAt: -1 })

orderSchema.virtual('items', {
  ref: 'OrderItem',
  localField: '_id',
  foreignField: 'order',
})

orderSchema.pre('findOneAndDelete', async function () {
  const doc = await this.model.findOne(this.getFilter())

  if (doc) {
    await mongoose.model('OrderItem').deleteMany({
      order: doc._id,
    })
  }
})

export default mongoose.models.Order || mongoose.model('Order', orderSchema)