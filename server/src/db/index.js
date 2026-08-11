import { Product } from '../models/Product.js';
import { Order } from '../models/Order.js';
import { Contact } from '../models/Contact.js';
import { fileDb } from '../db/fileStore.js';

let mode = 'mongo';

export function setDbMode(next) {
  mode = next;
}

export function getDbMode() {
  return mode;
}

export const db = {
  async listProducts(query) {
    if (mode === 'file') return fileDb.listProducts(query);

    const filter = {};
    if (query.category && query.category !== 'all') filter.category = query.category;
    if (query.featured === 'true') filter.featured = true;
    if (query.search) {
      filter.$or = [
        { name: { $regex: query.search, $options: 'i' } },
        { description: { $regex: query.search, $options: 'i' } },
      ];
    }

    let q = Product.find(filter);
    if (query.sort === 'price-asc') q = q.sort({ price: 1 });
    else if (query.sort === 'price-desc') q = q.sort({ price: -1 });
    else if (query.sort === 'rating') q = q.sort({ rating: -1, reviewCount: -1 });
    else q = q.sort({ featured: -1, createdAt: -1 });

    return q.lean();
  },

  async getProductBySlug(slug) {
    if (mode === 'file') return fileDb.getProductBySlug(slug);
    return Product.findOne({ slug }).lean();
  },

  async getProductById(id) {
    if (mode === 'file') return fileDb.getProductById(id);
    return Product.findById(id);
  },

  async createOrder(payload) {
    if (mode === 'file') return fileDb.createOrder(payload);
    return Order.create(payload);
  },

  async getOrderById(id) {
    if (mode === 'file') return fileDb.getOrderById(id);
    return Order.findById(id).lean();
  },

  async createContact(payload) {
    if (mode === 'file') return fileDb.createContact(payload);
    return Contact.create(payload);
  },
};
