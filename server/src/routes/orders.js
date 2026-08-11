import { Router } from 'express';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import { requireAuth, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', optionalAuth, async (req, res) => {
  try {
    const { customer, items, paymentMethod, notes } = req.body;

    if (!customer?.name || !customer?.email || !customer?.phone || !customer?.address) {
      return res.status(400).json({ message: 'Customer details are required' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const orderItems = [];
    let subtotal = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product || !product.inStock) {
        return res.status(400).json({ message: `Unavailable product: ${item.productId}` });
      }
      const quantity = Math.max(1, Number(item.quantity) || 1);
      subtotal += product.price * quantity;
      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.images?.[0] || '',
      });
    }

    const shipping = subtotal >= 499 ? 0 : 49;
    const total = subtotal + shipping;

    const order = await Order.create({
      user: req.user?._id,
      customer,
      items: orderItems,
      subtotal,
      shipping,
      total,
      paymentMethod: paymentMethod === 'upi' ? 'upi' : 'cod',
      notes: notes || '',
      status: 'confirmed',
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/mine', requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).lean();
    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (order.user) {
      if (!req.user || String(order.user) !== String(req.user._id)) {
        return res.status(403).json({ message: 'Not allowed to view this order' });
      }
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
