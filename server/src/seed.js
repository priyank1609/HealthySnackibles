import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import { Product } from './models/Product.js';
import { User } from './models/User.js';
import { Order } from './models/Order.js';
import { Contact } from './models/Contact.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SAMPLE_USER = {
  name: 'Priya Sharma',
  email: 'priya@cravelo.co',
  password: 'Cravelo@123',
  phone: '9876543210',
  addresses: [
    {
      label: 'Home',
      line1: '12, Green Acres, Andheri West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400058',
      isDefault: true,
    },
    {
      label: 'Office',
      line1: 'B69/A1, Block B, Extn 1, Times Appartment, Shalimar Garden',
      city: 'Ghaziabad',
      state: 'UP',
      pincode: '201005',
      isDefault: false,
    },
  ],
};

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/healthy-snackibles';
  await connectDB(uri);

  const file = path.join(__dirname, '../data/products.json');
  const productsData = JSON.parse(fs.readFileSync(file, 'utf8'));

  await Promise.all([
    Product.deleteMany({}),
    User.deleteMany({}),
    Order.deleteMany({}),
    Contact.deleteMany({}),
  ]);

  const products = await Product.insertMany(productsData);

  const user = await User.create(SAMPLE_USER);

  const pick = (...slugs) =>
    products.filter((p) => slugs.includes(p.slug));

  const [p5g, pSaunf, pGinger, pPowder, pCombo] = [
    products.find((p) => p.slug === '5-gram-jaggery-cubes-250g'),
    products.find((p) => p.slug === 'saunf-gud-bites-300g'),
    products.find((p) => p.slug === 'ginger-gud-bites-300g'),
    products.find((p) => p.slug === 'natural-jaggery-powder-250g-i-pack-of-3-6-10-copy'),
    products.find((p) => p.slug === 'the-wellness-gud-combo'),
  ];

  const home = user.addresses[0];
  const customer = {
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: home.line1,
    city: home.city,
    pincode: home.pincode,
  };

  const buildItems = (list) =>
    list.map(({ product, quantity }) => ({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.images?.[0] || '',
    }));

  const orderSpecs = [
    {
      daysAgo: 28,
      status: 'delivered',
      paymentMethod: 'cod',
      notes: 'Please leave at the gate',
      lines: [
        { product: p5g, quantity: 2 },
        { product: pSaunf, quantity: 1 },
      ],
    },
    {
      daysAgo: 14,
      status: 'delivered',
      paymentMethod: 'upi',
      notes: '',
      lines: [
        { product: pGinger, quantity: 1 },
        { product: pPowder, quantity: 2 },
      ],
    },
    {
      daysAgo: 5,
      status: 'shipped',
      paymentMethod: 'cod',
      notes: 'Gift wrap if possible',
      lines: [{ product: pCombo, quantity: 1 }],
    },
    {
      daysAgo: 1,
      status: 'confirmed',
      paymentMethod: 'upi',
      notes: 'Office delivery preferred',
      lines: [
        { product: pSaunf, quantity: 1 },
        { product: p5g, quantity: 1 },
        { product: pGinger, quantity: 1 },
      ],
    },
  ];

  for (const spec of orderSpecs) {
    const items = buildItems(spec.lines);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shipping = subtotal >= 499 ? 0 : 49;
    const createdAt = new Date(Date.now() - spec.daysAgo * 24 * 60 * 60 * 1000);

    const order = await Order.create({
      user: user._id,
      customer,
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      paymentMethod: spec.paymentMethod,
      status: spec.status,
      notes: spec.notes,
    });

        await Order.collection.updateOne(
      { _id: order._id },
      { $set: { createdAt, updatedAt: createdAt } }
    );
  }

  await Contact.create({
    name: user.name,
    email: user.email,
    message: 'Loved the Saunf Gud Bites — when is the sesame limited edition back?',
  });

  console.log('MongoDB seed complete');
  console.log(`  Products: ${products.length}`);
  console.log(`  Sample user: ${SAMPLE_USER.email} / ${SAMPLE_USER.password}`);
  console.log(`  Orders: ${orderSpecs.length}`);
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
