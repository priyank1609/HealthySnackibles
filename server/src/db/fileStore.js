import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { randomUUID } from 'crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const productsFile = path.join(__dirname, '../../data/products.json');
const storeFile = path.join(__dirname, '../../data/local-store.json');

function readProductsSeed() {
  return JSON.parse(fs.readFileSync(productsFile, 'utf8')).map((p) => ({
    ...p,
    _id: p._id || randomUUID(),
  }));
}

function loadStore() {
  if (!fs.existsSync(storeFile)) {
    const products = readProductsSeed();
    const store = { products, orders: [], contacts: [] };
    fs.writeFileSync(storeFile, JSON.stringify(store, null, 2));
    return store;
  }
  return JSON.parse(fs.readFileSync(storeFile, 'utf8'));
}

function saveStore(store) {
  fs.writeFileSync(storeFile, JSON.stringify(store, null, 2));
}

export const fileDb = {
  mode: 'file',

  async listProducts({ category, featured, search, sort } = {}) {
    let products = loadStore().products;
    if (category && category !== 'all') {
      products = products.filter((p) => p.category === category);
    }
    if (featured === 'true' || featured === true) {
      products = products.filter((p) => p.featured);
    }
    if (search) {
      const q = String(search).toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (sort === 'price-asc') products.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') products.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') {
      products.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    } else {
      products.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return products;
  },

  async getProductBySlug(slug) {
    return loadStore().products.find((p) => p.slug === slug) || null;
  },

  async getProductById(id) {
    return loadStore().products.find((p) => p._id === id) || null;
  },

  async createOrder(order) {
    const store = loadStore();
    const created = {
      ...order,
      _id: randomUUID(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    store.orders.push(created);
    saveStore(store);
    return created;
  },

  async getOrderById(id) {
    return loadStore().orders.find((o) => o._id === id) || null;
  },

  async createContact(entry) {
    const store = loadStore();
    const created = { ...entry, _id: randomUUID(), createdAt: new Date().toISOString() };
    store.contacts.push(created);
    saveStore(store);
    return created;
  },

  async ensureReady() {
    loadStore();
  },

  async reseed() {
    const products = readProductsSeed();
    saveStore({ products, orders: [], contacts: [] });
    return products.length;
  },
};
