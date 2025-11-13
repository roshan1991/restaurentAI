const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const orderSchema = new Schema({
  table: { type: Schema.Types.ObjectId, ref: 'Table', required: true },
  server: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    menuItem: { type: Schema.Types.ObjectId, ref: 'MenuItem' },
    quantity: { type: Number, default: 1 },
    modifiers: [String],
    specialInstructions: String
  }],
  status: { type: String, enum: ['open', 'closed', 'void'], default: 'open' },
  orderType: { type: String, enum: ['dine-in', 'takeaway', 'delivery'], required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
