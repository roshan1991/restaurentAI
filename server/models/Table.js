const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const tableSchema = new Schema({
  tableNumber: { type: Number, required: true, unique: true },
  status: { type: String, enum: ['available', 'occupied', 'reserved'], default: 'available' }
});

module.exports = mongoose.model('Table', tableSchema);
