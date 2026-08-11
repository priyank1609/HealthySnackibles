import { Router } from 'express';
import { User } from '../models/User.js';
import { requireAuth, signToken } from '../middleware/auth.js';

const router = Router();

function sanitizeAddress(input = {}) {
  return {
    label: (input.label || 'Home').trim() || 'Home',
    line1: (input.line1 || '').trim(),
    city: (input.city || '').trim(),
    state: (input.state || '').trim(),
    pincode: (input.pincode || '').trim(),
    isDefault: !!input.isDefault,
  };
}

function validateAddress(addr) {
  if (!addr.line1 || !addr.city || !addr.pincode) {
    return 'Address line, city, and pincode are required';
  }
  return null;
}

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) return res.status(409).json({ message: 'Email already registered' });

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      phone: phone || '',
      addresses: [],
    });

    const token = signToken(user._id);
    res.status(201).json({ token, user: user.toSafeJSON() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = signToken(user._id);
    res.json({ token, user: user.toSafeJSON() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  res.json({ user: req.user.toSafeJSON() });
});

router.put('/me', requireAuth, async (req, res) => {
  try {
    const { name, phone } = req.body;
    if (name !== undefined) req.user.name = name.trim();
    if (phone !== undefined) req.user.phone = phone;
    await req.user.save();
    res.json({ user: req.user.toSafeJSON() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/me/addresses', requireAuth, async (req, res) => {
  try {
    const addr = sanitizeAddress(req.body);
    const error = validateAddress(addr);
    if (error) return res.status(400).json({ message: error });

    if (!req.user.addresses.length) addr.isDefault = true;
    if (addr.isDefault) {
      req.user.addresses.forEach((a) => {
        a.isDefault = false;
      });
    }

    req.user.addresses.push(addr);
    req.user.normalizeDefaults();
    await req.user.save();
    res.status(201).json({ user: req.user.toSafeJSON() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/me/addresses/:id', requireAuth, async (req, res) => {
  try {
    const entry = req.user.addresses.id(req.params.id);
    if (!entry) return res.status(404).json({ message: 'Address not found' });

    const addr = sanitizeAddress({ ...entry.toObject(), ...req.body });
    const error = validateAddress(addr);
    if (error) return res.status(400).json({ message: error });

    entry.label = addr.label;
    entry.line1 = addr.line1;
    entry.city = addr.city;
    entry.state = addr.state;
    entry.pincode = addr.pincode;

    if (addr.isDefault) {
      req.user.addresses.forEach((a) => {
        a.isDefault = String(a._id) === String(entry._id);
      });
    }

    req.user.normalizeDefaults();
    await req.user.save();
    res.json({ user: req.user.toSafeJSON() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/me/addresses/:id/default', requireAuth, async (req, res) => {
  try {
    const entry = req.user.addresses.id(req.params.id);
    if (!entry) return res.status(404).json({ message: 'Address not found' });

    req.user.addresses.forEach((a) => {
      a.isDefault = String(a._id) === String(entry._id);
    });
    await req.user.save();
    res.json({ user: req.user.toSafeJSON() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/me/addresses/:id', requireAuth, async (req, res) => {
  try {
    const entry = req.user.addresses.id(req.params.id);
    if (!entry) return res.status(404).json({ message: 'Address not found' });

    const wasDefault = entry.isDefault;
    entry.deleteOne();
    if (wasDefault && req.user.addresses.length) {
      req.user.addresses[0].isDefault = true;
    }
    await req.user.save();
    res.json({ user: req.user.toSafeJSON() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/me/password', requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required' });
    }
    if (String(newPassword).length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }

    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.comparePassword(currentPassword))) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();
    res.json({ message: 'Password updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
