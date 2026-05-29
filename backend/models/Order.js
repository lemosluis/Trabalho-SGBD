const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  name: String,
  price: Number,
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
});

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, 'Nome do cliente é obrigatório'],
    },
    customerEmail: {
      type: String,
      required: [true, 'Email do cliente é obrigatório'],
    },
    items: [orderItemSchema],
    total: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pendente', 'processando', 'enviado', 'entregue', 'cancelado'],
      default: 'pendente',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
