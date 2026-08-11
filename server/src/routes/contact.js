import { Router } from 'express';
import { Contact } from '../models/Contact.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required' });
    }
    const entry = await Contact.create({ name, email, message });
    res.status(201).json({ message: 'Thanks! We will get back to you soon.', id: entry._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
