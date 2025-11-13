const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Get all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().populate('table').populate('server').populate('items.menuItem');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get open order for a table
router.get('/table/:tableId', async (req, res) => {
  try {
    const order = await Order.findOne({ table: req.params.tableId, status: 'open' })
      .populate('table')
      .populate('server')
      .populate('items.menuItem');
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new order
router.post('/', async (req, res) => {
  const order = new Order({
    table: req.body.table,
    server: req.body.server,
    items: req.body.items,
    status: req.body.status,
    orderType: req.body.orderType
  });

  try {
    const newOrder = await order.save();
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Add item to an order
router.post('/:id/items', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.items.push(req.body.item);
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
